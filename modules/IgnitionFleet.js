import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Truck, BarChart3, ChevronRight } from 'lucide-react-native';

export default function IgnitionFleet() {
  const fleets = [
    { id: 1, client: 'LEANDER UTILITY', units: 14, active: 3, budget: '$12,400', health: 'GOOD' },
    { id: 2, client: 'TEXAS LOGISTICS', units: 42, active: 8, budget: '$2,100', health: 'CRITICAL' }
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.sectionLabel}>FLEET ACCOUNT OVERVIEW</Text>
      <ScrollView>
        {fleets.map(f => (
          <TouchableOpacity key={f.id} style={styles.fleetCard}>
            <View style={styles.fleetHeader}>
              <View style={styles.clientInfo}>
                <Truck color="#3b82f6" size={18} />
                <Text style={styles.clientName}>{f.client}</Text>
              </View>
              <View style={[styles.healthBadge, { backgroundColor: f.health === 'GOOD' ? '#064e3b' : '#451a03' }]}>
                <Text style={[styles.healthText, { color: f.health === 'GOOD' ? '#10b981' : '#f59e0b' }]}>{f.health}</Text>
              </View>
            </View>
            
            <View style={styles.statsRow}>
              <View style={styles.stat}>
                <Text style={styles.statVal}>{f.active}/{f.units}</Text>
                <Text style={styles.statLab}>IN BAY</Text>
              </View>
              <View style={styles.stat}>
                <Text style={styles.statVal}>{f.budget}</Text>
                <Text style={styles.statLab}>BAL REMAINING</Text>
              </View>
              <BarChart3 color="#475569" size={20} />
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  sectionLabel: { color: '#475569', fontSize: 10, fontWeight: '900', letterSpacing: 1, marginBottom: 15 },
  fleetCard: { backgroundColor: '#0f172a', padding: 20, borderRadius: 16, marginBottom: 15, borderWidth: 1, borderColor: '#1e293b' },
  fleetHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 },
  clientInfo: { flexDirection: 'row', alignItems: 'center' },
  clientName: { color: '#fff', fontWeight: 'bold', fontSize: 14, marginLeft: 10 },
  healthBadge: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6 },
  healthText: { fontSize: 8, fontWeight: '900' },
  statsRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderTopWidth: 1, borderTopColor: '#1e293b', paddingTop: 15 },
  stat: { flex: 1 },
  statVal: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  statLab: { color: '#475569', fontSize: 8, fontWeight: 'bold', marginTop: 2 }
});