import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { PenTool, CheckCircle2 } from 'lucide-react-native';
import * as Haptics from 'expo-haptics';

export default function EnrollmentCatch({ profile, onComplete }) {
  const [hasScrolled, setHasScrolled] = useState(false);
  const [signed, setSigned] = useState(false);

  const handleScroll = (event) => {
    const { layoutMeasurement, contentOffset, contentSize } = event.nativeEvent;
    // Unlock the accept button when the user scrolls near the bottom of the terms
    if (layoutMeasurement.height + contentOffset.y >= contentSize.height - 20) {
      setHasScrolled(true);
    }
  };

  const handleSign = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setSigned(true);
  };

  const handleAccept = () => {
    if (hasScrolled && signed) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
      onComplete();
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>WELCOME TO IGNITION OS</Text>
      <Text style={styles.subtitle}>SECURITY & LIABILITY ONBOARDING</Text>

      <View style={styles.scrollWrapper}>
        <ScrollView 
          style={styles.scrollView}
          onScroll={handleScroll}
          scrollEventThrottle={16}
        >
          <Text style={styles.sectionTitle}>SECTION 1: PERSONAL TOOL OWNERSHIP</Text>
          <Text style={styles.paragraph}>I acknowledge that I am solely responsible for the maintenance, security, and tracking of my personal toolset. The shop is not liable for loss or damage to personal assets.</Text>
          
          <Text style={styles.sectionTitle}>SECTION 2: SHOP ASSET CUSTODY</Text>
          <Text style={styles.paragraph}>I agree that any shop-owned hardware (scanners, jacks, specialty tools) assigned to my bay or checked out via my ID is my responsibility. I will report missing items immediately via the Investigation Log.</Text>
          
          <Text style={styles.sectionTitle}>SECTION 3: SYSTEM ACCESS</Text>
          <Text style={styles.paragraph}>I acknowledge that access to the Ignition Mobile terminal is logged and tracked. Misuse of the system for unauthorized diagnostics or estimates is grounds for immediate termination.</Text>
        </ScrollView>
      </View>

      <Text style={styles.signLabel}>SIGN TO ACKNOWLEDGE</Text>
      {!signed ? (
        <TouchableOpacity style={styles.signBtn} onPress={handleSign}>
          <PenTool color="#fff" size={20} />
          <Text style={styles.signBtnText}>TAP TO DIGITALLY SIGN</Text>
        </TouchableOpacity>
      ) : (
        <View style={styles.signedBox}>
          <CheckCircle2 color="#10b981" size={24} />
          <Text style={styles.signedText}>SIGNED BY {profile?.name}</Text>
        </View>
      )}

      <TouchableOpacity 
        style={[styles.acceptBtn, (hasScrolled && signed) ? styles.acceptActive : styles.acceptDisabled]}
        disabled={!(hasScrolled && signed)}
        onPress={handleAccept}
      >
        <Text style={styles.acceptBtnText}>
          {(hasScrolled && signed) ? 'ACCEPT & ENTER SHOP' : 'SCROLL & SIGN TO ACCEPT'}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 30, justifyContent: 'center' },
  title: { color: '#fff', fontSize: 24, fontWeight: '900', fontStyle: 'italic', marginBottom: 5 },
  subtitle: { color: '#3b82f6', fontSize: 10, fontWeight: '900', letterSpacing: 2, marginBottom: 30 },
  scrollWrapper: { height: 250, backgroundColor: '#0f172a', borderRadius: 16, padding: 20, marginBottom: 30, borderWidth: 1, borderColor: '#1e293b' },
  scrollView: { flex: 1 },
  sectionTitle: { color: '#f8fafc', fontSize: 10, fontWeight: '900', marginBottom: 10, letterSpacing: 1 },
  paragraph: { color: '#94a3b8', fontSize: 12, lineHeight: 20, marginBottom: 20 },
  signLabel: { color: '#475569', fontSize: 10, fontWeight: '900', textAlign: 'center', marginBottom: 15, letterSpacing: 1 },
  signBtn: { backgroundColor: '#2563eb', padding: 20, borderRadius: 16, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginBottom: 30 },
  signBtnText: { color: '#fff', fontWeight: 'bold', marginLeft: 10 },
  signedBox: { backgroundColor: '#064e3b', padding: 20, borderRadius: 16, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginBottom: 30, borderWidth: 1, borderColor: '#10b981' },
  signedText: { color: '#10b981', fontWeight: '900', marginLeft: 10, letterSpacing: 1 },
  acceptBtn: { padding: 25, borderRadius: 24, alignItems: 'center', justifyContent: 'center' },
  acceptActive: { backgroundColor: '#10b981' },
  acceptDisabled: { backgroundColor: '#1e293b' },
  acceptBtnText: { color: '#fff', fontWeight: '900', fontSize: 14, letterSpacing: 1 }
});
