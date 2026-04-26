import { useState } from 'react';

export const useIgnitionCipher = () => {
  const [activeProfile, setActiveProfile] = useState(null);

  const [profiles, setProfiles] = useState({
    '1111': { 
      name: 'A. MANAGER', role: 'ADMIN', 
      allowed: ['intake', 'queue', 'vin', 'voice', 'estimates', 'parts', 'procure', 'tools', 'inv', 'admin', 'fleet'],
      preferences: { pinnedSpecs: ['Model Year', 'Make', 'Model'] },
      hasSignedWaiver: true
    },
    '1234': { 
      name: 'T. OBRIEN', role: 'TECHNICIAN', 
      allowed: ['queue', 'vin', 'voice', 'parts', 'tools'],
      preferences: { pinnedSpecs: ['Model Year', 'Make', 'Model', 'Displacement (L)'] },
      hasSignedWaiver: false // Needs to sign waiver on next login!
    },
    '2222': { 
      name: 'S. WRITER', role: 'SERVICE', 
      allowed: ['intake', 'queue', 'vin', 'estimates', 'parts', 'procure'],
      preferences: { pinnedSpecs: ['Model Year', 'Make', 'Model'] },
      hasSignedWaiver: true
    },
    '3333': { 
      name: 'L. PILOT', role: 'DEVELOPER', 
      allowed: ['intake', 'queue', 'vin', 'voice', 'estimates', 'parts', 'procure', 'tools', 'inv', 'admin', 'fleet'],
      preferences: { pinnedSpecs: ['Model Year', 'Make', 'Model', 'VIN'] },
      hasSignedWaiver: true
    }
  });

  const updatePrefs = (newPins) => {
    if (!activeProfile) return;
    const pin = Object.keys(profiles).find(key => profiles[key].name === activeProfile.name);
    setProfiles(prev => ({
      ...prev,
      [pin]: { ...prev[pin], preferences: { pinnedSpecs: newPins } }
    }));
    setActiveProfile(prev => ({ ...prev, preferences: { pinnedSpecs: newPins } }));
  };

  const authenticate = (pin) => {
    if (profiles[pin]) {
      setActiveProfile(profiles[pin]);
      return true;
    }
    return false;
  };

  const signWaiver = () => {
    if (!activeProfile) return;
    const pin = Object.keys(profiles).find(key => profiles[key].name === activeProfile.name);
    setProfiles(prev => ({
      ...prev,
      [pin]: { ...prev[pin], hasSignedWaiver: true }
    }));
    setActiveProfile(prev => ({ ...prev, hasSignedWaiver: true }));
  };

  return { activeProfile, authenticate, logout: () => setActiveProfile(null), updatePrefs, signWaiver };
};