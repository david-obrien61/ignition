import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { Settings, CheckCircle2, Circle, ShieldAlert } from 'lucide-react-native';
import * as Haptics from 'expo-haptics';

export default function AdminSubscription({ registry, onToggle }) {
  const modules = Object.values(registry).filter(m => m.id !== 'admin');

  const handlePress = (id) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    onToggle(id);
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.sectionLabel}>COMPOSABLE BLOCK MANAGEMENT</Text>
      
      <View style={styles.onboardingCard}>
        <ShieldAlert color="#f59e0b" size={20} />
        <View style={{marginLeft: 15, flex: 1}}>
          <Text style={styles.obTitle}>ONBOARDING REQUIRED</Text>
          <Text style={styles.obDesc}>New blocks require liability sign-off before activation in Leander, TX.</Text>
        </View>
      </View>

      {modules.map(sub => (
        <TouchableOpacity 
          key={sub.id} 
          style={[styles.subCard, !sub.active && styles.inactiveCard]}
          onPress={() => handlePress(sub.id)}
        >
          <View style={styles.subInfo}>
            <Text style={styles.subName}>{sub.label.toUpperCase()}</Text>
            <Text style={styles.subPrice}>${sub.price}/mo</Text>
          </View>
          
          <View style={styles.statusAction}>
            {sub.active ? (
              <View style={styles.activeBadge}>
                <CheckCircle2 color="#10b981" size={16} />
                <Text style={styles.activeText}>ACTIVE</Text>
              </View>
            ) : (
              <View style={styles.inactiveBadge}>
                <Circle color="#475569" size={16} />
                <Text style={styles.inactiveText}>OFFLINE</Text>
              </View>
            )}
          </View>
        </TouchableOpacity>
      ))}
      
      <Text style={styles.footerNote}>LICENSED TO: LEANDER FLEET SOLUTIONS</Text>
      <View style={{height: 40}} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  sectionLabel: { color: '#475569', fontSize: 10, fontWeight: '900', letterSpacing: 1, marginBottom: 15 },
  onboardingCard: { backgroundColor: '#451a03', padding: 15, borderRadius: 12, flexDirection: 'row', alignItems: 'center', marginBottom: 20, borderWidth: 1, borderColor: '#78350f' },
  obTitle: { color: '#fbbf24', fontWeight: 'bold', fontSize: 11 },
  obDesc: { color: '#fef3c7', fontSize: 9, marginTop: 2 },
  subCard: { backgroundColor: '#0f172a', padding: 18, borderRadius: 16, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10, borderWidth: 1, borderColor: '#1e293b' },
  inactiveCard: { borderColor: '#020617' },
  subName: { color: '#fff', fontWeight: 'bold', fontSize: 13, letterSpacing: 1 },
  subPrice: { color: '#3b82f6', fontSize: 10, fontWeight: 'bold', marginTop: 4 },
  statusAction: { flexDirection: 'row', alignItems: 'center' },
  activeBadge: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#064e3b', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6 },
  activeText: { color: '#10b981', fontSize: 8, fontWeight: '900', marginLeft: 5 },
  inactiveBadge: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 8, paddingVertical: 4 },
  inactiveText: { color: '#475569', fontSize: 8, fontWeight: '900', marginLeft: 5 },
  footerNote: { color: '#1e293b', fontSize: 8, fontWeight: '900', textAlign: 'center', marginTop: 20 }
});