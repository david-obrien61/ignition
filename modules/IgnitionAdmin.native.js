import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, ActivityIndicator } from 'react-native';
import { Mic, Square, Package, Activity } from 'lucide-react-native';
import * as Haptics from 'expo-haptics';

export default function IgnitionVoice({ selectedJob }) {
  const [isRecording, setIsRecording] = useState(false);
  const [isParsing, setIsParsing] = useState(false);
  const [suggestedParts, setSuggestedParts] = useState([]);

  const startDiagnostic = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setIsRecording(true);
    setSuggestedParts([]);
  };

  const stopDiagnostic = () => {
    setIsRecording(false);
    setIsParsing(true);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    
    // MOCK AI PARSING: Simulating the extraction of your "99 Bird" scenario
    setTimeout(() => {
      const mockResult = [
        { id: '1', name: 'Front Rotors', qty: 2, source: 'Tech Voice' },
        { id: '2', name: 'Brake Pad Set', qty: 1, source: 'Tech Voice' },
        { id: '3', name: 'Inner Tie Rods', qty: 2, source: 'Tech Voice' },
        { id: '4', name: 'Outer Tie Rods', qty: 2, source: 'Tech Voice' },
        { id: '5', name: 'Upper Ball Joints', qty: 2, source: 'Tech Voice' },
        { id: '6', name: 'Lower Ball Joints', qty: 2, source: 'Tech Voice' },
        { id: '7', name: 'Brake Lubricant / Anti-Seize', qty: 1, source: 'AI Suggestion', isAdvised: true },
        { id: '8', name: 'Brake Cleaner (14oz)', qty: 2, source: 'AI Suggestion', isAdvised: true },
        { id: '9', name: 'Cotter Pin Assortment', qty: 1, source: 'AI Suggestion', isAdvised: true }
      ];
      setSuggestedParts(mockResult);
      setIsParsing(false);
    }, 2000);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.jobTitle}>DIAGNOSTIC SCRIBE // {selectedJob?.jobId || 'GENERAL'}</Text>
        <Text style={styles.subtitle}>HANDS-FREE INSPECTION MODE</Text>
      </View>

      <View style={styles.statusBox}>
        {isRecording ? (
          <View style={styles.recordingRow}>
            <Activity size="small" color="#ef4444" />
            <Text style={styles.listeningText}>LISTENING TO TECH...</Text>
          </View>
        ) : (
          <Text style={styles.idleText}>READY FOR TEARDOWN NOTES</Text>
        )}
      </View>

      <ScrollView style={styles.resultsArea} showsVerticalScrollIndicator={false}>
        {isParsing && (
          <View style={styles.parsingCenter}>
            <ActivityIndicator color="#3b82f6" size="large" />
            <Text style={styles.parsingText}>EXTRACTING PARTS...</Text>
          </View>
        )}
        
        {suggestedParts.map((part) => (
          <View key={part.id} style={[styles.partCard, part.isAdvised && styles.advisedCard]}>
            <View style={styles.partInfo}>
              <Text style={styles.partName}>{part.name.toUpperCase()}</Text>
              <Text style={styles.partSource}>{part.source}</Text>
            </View>
            <View style={styles.qtyBox}>
              <Text style={styles.qtyText}>x{part.qty}</Text>
            </View>
          </View>
        ))}
      </ScrollView>

      <View style={styles.footer}>
        {!isRecording ? (
          <TouchableOpacity style={styles.startBtn} onPress={startDiagnostic}>
            <Mic color="#fff" size={24} />
            <Text style={styles.btnText}>START DIAGNOSTIC</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity style={styles.stopBtn} onPress={stopDiagnostic}>
            <Square color="#fff" size={24} />
            <Text style={styles.btnText}>END & GENERATE MANIFEST</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#020617', padding: 20 },
  header: { marginBottom: 20 },
  jobTitle: { color: '#fff', fontSize: 16, fontWeight: '900' },
  subtitle: { color: '#475569', fontSize: 10, fontWeight: 'bold' },
  statusBox: { height: 80, backgroundColor: '#0f172a', borderRadius: 20, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: '#1e293b', marginBottom: 20 },
  recordingRow: { flexDirection: 'row', alignItems: 'center' },
  listeningText: { color: '#ef4444', fontWeight: '900', letterSpacing: 1, marginLeft: 10 },
  idleText: { color: '#334155', fontWeight: '900' },
  resultsArea: { flex: 1 },
  parsingCenter: { alignItems: 'center', marginTop: 20 },
  parsingText: { color: '#3b82f6', fontSize: 10, fontWeight: '900', marginTop: 10 },
  partCard: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#0f172a', padding: 15, borderRadius: 12, marginBottom: 8, borderWidth: 1, borderColor: '#1e293b' },
  advisedCard: { borderColor: '#f59e0b', borderStyle: 'dashed' },
  partInfo: { flex: 1 },
  partName: { color: '#fff', fontSize: 13, fontWeight: 'bold' },
  partSource: { color: '#475569', fontSize: 9, fontWeight: 'bold' },
  qtyBox: { backgroundColor: '#1e293b', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 6 },
  qtyText: { color: '#3b82f6', fontWeight: '900', fontSize: 12 },
  footer: { paddingBottom: 20, paddingTop: 10 },
  startBtn: { backgroundColor: '#3b82f6', flexDirection: 'row', justifyContent: 'center', alignItems: 'center', padding: 20, borderRadius: 20 },
  stopBtn: { backgroundColor: '#ef4444', flexDirection: 'row', justifyContent: 'center', alignItems: 'center', padding: 20, borderRadius: 20 },
  btnText: { color: '#fff', fontWeight: '900', marginLeft: 10 }
});