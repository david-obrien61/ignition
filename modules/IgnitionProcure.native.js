import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { ShoppingCart, Truck, Clock } from 'lucide-react-native';

export default function IgnitionProcure() {
  const vendors = [
    { id: 1, name: 'Leander Auto Parts', status: 'Delivering', eta: '12 min' },
    { id: 2, name: 'North Austin Fleet', status: 'Pending Quote', eta: 'N/A' }
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.sectionLabel}>PARTS PROCUREMENT</Text>
      {vendors.map(v => (
        <View key={v.id} style={styles.card}>
          <View>
            <Text style={styles.vendorName}>{v.name}</Text>
            <Text style={styles.statusText}>{v.status}</Text>
          </View>
          <View style={styles.etaBox}>
            <Clock color="#3b82f6" size={12} />
            <Text style={styles.etaText}>{v.eta}</Text>
          </View>
        </View>
      ))}
      <TouchableOpacity style={styles.orderBtn}>
        <ShoppingCart color="#fff" size={18} />
        <Text style={styles.orderBtnText}>NEW PROCUREMENT REQUEST</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  sectionLabel: { color: '#475569', fontSize: 10, fontWeight: '900', letterSpacing: 1, marginBottom: 15 },
  card: { backgroundColor: '#0f172a', padding: 15, borderRadius: 12, marginBottom: 10, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  vendorName: { color: '#f8fafc', fontWeight: 'bold', fontSize: 14 },
  statusText: { color: '#3b82f6', fontSize: 11, marginTop: 2 },
  etaBox: { flexDirection: 'row', alignItems: 'center' },
  etaText: { color: '#fff', fontSize: 11, marginLeft: 5, fontWeight: 'bold' },
  orderBtn: { backgroundColor: '#2563eb', padding: 15, borderRadius: 12, marginTop: 10, flexDirection: 'row', justifyContent: 'center', alignItems: 'center' },
  orderBtnText: { color: '#fff', fontWeight: 'bold', marginLeft: 10, fontSize: 12 }
});