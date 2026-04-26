import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { ShieldCheck, AlertCircle, FileText } from 'lucide-react-native';

export default function IgnitionCompliance() {
  return (
    <View style={styles.container}>
      <Text style={styles.sectionLabel}>LIABILITY & COMPLIANCE</Text>
      <View style={styles.statusCard}>
        <ShieldCheck color="#10b981" size={24} />
        <View style={{marginLeft: 15}}>
          <Text style={styles.statusTitle}>OSHA STANDARDS MET</Text>
          <Text style={styles.statusSub}>Last Audit: 10:45 AM (Today)</Text>
        </View>
      </View>
      <View style={styles.item}>
        <FileText color="#64748b" size={16} />
        <Text style={styles.itemText}>Safety Sign-off: Truck 4492</Text>
        <Text style={styles.okText}>OK</Text>
      </View>
      <View style={styles.item}>
        <AlertCircle color="#f59e0b" size={16} />
        <Text style={styles.itemText}>Environmental Disposal Log</Text>
        <Text style={styles.pendingText}>PENDING</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  sectionLabel: { color: '#475569', fontSize: 10, fontWeight: '900', letterSpacing: 1, marginBottom: 15 },
  statusCard: { backgroundColor: '#064e3b', padding: 20, borderRadius: 12, flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  statusTitle: { color: '#10b981', fontWeight: '900', fontSize: 14 },
  statusSub: { color: '#fff', fontSize: 10, opacity: 0.8 },
  item: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#1e293b' },
  itemText: { color: '#f8fafc', fontSize: 13, flex: 1, marginLeft: 10 },
  okText: { color: '#10b981', fontWeight: 'bold', fontSize: 11 },
  pendingText: { color: '#f59e0b', fontWeight: 'bold', fontSize: 11 }
});