import os
import time
from typing import List, Tuple
from pydantic import BaseModel, Field
from fastapi import FastAPI, UploadFile, File

# ==========================================
# 1. DATA MODELS (Strict Data Shapes)
# ==========================================
class ParsedTechNote(BaseModel):
    part: str = Field(description="The generic name of the requested part")
    vehicle: str = Field(description="Target vehicle details including Year/Make/Model")

class VendorQuote(BaseModel):
    vendor: str
    part_no: str
    cost: float
    stock: str 
    eta_hours: int

class ProcessedEstimate(VendorQuote):
    retail: float
    profit: float

# ==========================================
# 2. CONFIGURATION: SHOP PRICE MATRIX
# ==========================================
PRICE_MATRIX = [
    {"max_cost": 50, "markup": 1.0},    # 100% markup on small items
    {"max_cost": 200, "markup": 0.6},   # 60% markup
    {"max_cost": 1000, "markup": 0.4},  # 40% markup
    {"max_cost": 10000, "markup": 0.25} # 25% markup on big ticket items
]

# ==========================================
# 3. EXTERNAL SERVICES (Vendors & AI Mock)
# ==========================================
def get_live_vendor_inventory(part_name: str, vehicle: str) -> List[VendorQuote]:
    """Simulates querying PartsTech, Nexpart, or FleetPride APIs."""
    return [
        VendorQuote(vendor="NAPA", part_no="ALT-9921", cost=185.00, stock="Local", eta_hours=2),
        VendorQuote(vendor="AutoZone", part_no="AZ-882", cost=192.50, stock="Local", eta_hours=1),
        VendorQuote(vendor="DieselSpecialist", part_no="DS-X10", cost=160.00, stock="Warehouse", eta_hours=24)
    ]

def extract_parts_from_text(note: str) -> ParsedTechNote:
    """
    [REAL AI INTEGRATION POINT] 
    Pass the 'note' to an LLM (OpenAI/Gemini) to extract JSON matching ParsedTechNote.
    """
    return ParsedTechNote(part="Alternator", vehicle="2018 Ram 3500 Cummins")

# ==========================================
# 4. BUSINESS LOGIC ENGINES
# ==========================================
def calculate_retail_price(cost: float) -> float:
    for tier in PRICE_MATRIX:
        if cost <= tier["max_cost"]:
            return round(cost * (1 + tier["markup"]), 2)
    return round(cost * 1.2, 2)

def build_smart_estimate(tech_voice_note: str) -> Tuple[ProcessedEstimate, List[ProcessedEstimate]]:
    extracted = extract_parts_from_text(tech_voice_note)
    quotes = get_live_vendor_inventory(extracted.part, extracted.vehicle)
    
    processed_options = []
    for q in quotes:
        retail = calculate_retail_price(q.cost)
        profit = round(retail - q.cost, 2)
        processed_options.append(
            ProcessedEstimate(
                vendor=q.vendor, part_no=q.part_no, cost=q.cost,
                stock=q.stock, eta_hours=q.eta_hours, retail=retail, profit=profit
            )
        )

    # Recommend highest profit with Local stock
    recommendation = sorted(processed_options, key=lambda x: (x.stock != 'Local', -x.profit))[0]
    return recommendation, processed_options

# ==========================================
# 5. API ROUTER (FastAPI)
# ==========================================
app = FastAPI()

@app.post("/transcribe")
async def transcribe_audio(file: UploadFile = File(...)):
    # A. Save the incoming audio file locally
    file_location = f"temp_{file.filename}"
    with open(file_location, "wb") as buffer:
        buffer.write(await file.read())
    
    # B. Transcribe Audio -> Text (Placeholder for OpenAI Whisper API)
    transcribed_text = "Diagnostics complete. The 2018 Ram 3500 needs a new alternator, current one is seized."
    
    # C. Run through our Business Logic Engine
    best_option, all_options = build_smart_estimate(transcribed_text)
    
    # D. Shape the data for the React Native App
    parts_manifest = [
        {
            "id": str(i), 
            "name": f"{opt.part_no} ({opt.vendor})", 
            "qty": 1, 
            "price": opt.retail,  # Pushing the dynamically calculated retail price!
            "source": "AI Sourced"
        }
        for i, opt in enumerate(all_options)
    ]
    
    # E. Cleanup temporary audio file
    if os.path.exists(file_location):
        os.remove(file_location)
        
    return {
        "transcription": transcribed_text,
        "partsManifest": parts_manifest
    }
