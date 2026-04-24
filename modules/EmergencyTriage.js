import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Navigation, MapPin, AlertCircle } from 'lucide-react-native';

export default function EmergencyTriage() {
  const activeEvents = [
    { id: 1, site: 'HWY 183 / CRYSTAL FALLS', type: 'HYDRAULIC FAILURE', dist: '2.4 mi', color: '#ef4444' },
    { id: 2, site: 'HERO WAY NORTH', type: 'ELECTRICAL / NO START', dist: '5.1 mi', color: '#f59e0b' }
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.sectionLabel}>PRIORITY DISPATCH</Text>
      {activeEvents.map(event => (
        <TouchableOpacity key={event.id} style={[styles.eventCard, { borderLeftColor: event.color }]}>
          <View style={styles.info}>
            <Text style={styles.typeText}>{event.type}</Text>
            <View style={styles.locRow}>
              <MapPin color="#475569" size={12} />
              <Text style={styles.locText}>{event.site}</Text>
            </View>
          </View>
          <View style={[styles.distBadge, { backgroundColor: event.color }]}>
            <Navigation color="#fff" size={12} />
            <Text style={styles.distText}>{event.dist}</Text>
          </View>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  sectionLabel: { color: '#475569', fontSize: 10, fontWeight: '900', letterSpacing: 1, marginBottom: 15 },
  eventCard: { backgroundColor: '#0f172a', padding: 15, borderRadius: 12, marginBottom: 10, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderLeftWidth: 4 },
  typeText: { color: '#f8fafc', fontWeight: 'bold', fontSize: 14 },
  locRow: { flexDirection: 'row', alignItems: 'center', marginTop: 4 },
  locText: { color: '#64748b', fontSize: 11, marginLeft: 4 },
  distBadge: { paddingHorizontal: 10, paddingVertical: 6, borderRadius: 8, flexDirection: 'row', alignItems: 'center' },
  distText: { color: '#fff', fontSize: 10, fontWeight: 'bold', marginLeft: 4 }
});