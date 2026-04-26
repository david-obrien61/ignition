import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, ScrollView } from 'react-native';
import { FileCheck, PenTool, Send } from 'lucide-react-native';
import * as Haptics from 'expo-haptics';

export default function CustomerEstimate({ selectedJob }) {
  const [signed, setSigned] = useState(false);
  const [phone, setPhone] = useState('');

  const parts = selectedJob?.suggestedParts || [];
  
  // Use dynamic price from API if available, fallback to mock $85
  const partsTotal = parts.reduce((acc, part) => acc + (part.qty * (part.price || 85)), 0);
  const laborTotal = 180.00;
  const totalDue = partsTotal + laborTotal;

  const handleSign = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setSigned(true);
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.headerLabel}>REPAIR ESTIMATE // {selectedJob?.jobId || '#9902'}</Text>
      
      <View style={styles.invoiceCard}>
        {parts.map((p, i) => (
          <View key={i} style={styles.row}>
            <Text style={styles.item}>{p.qty}x {p.name}</Text>
            <Text style={styles.price}>${(p.qty * (p.price || 85)).toFixed(2)}</Text>
          </View>
        ))}
        <View style={styles.row}><Text style={styles.item}>Labor / Bay Time (1.5h)</Text><Text style={styles.price}>${laborTotal.toFixed(2)}</Text></View>
        <View style={[styles.row, styles.totalRow]}><Text style={styles.totalLabel}>TOTAL DUE</Text><Text style={styles.totalPrice}>${totalDue.toFixed(2)}</Text></View>
      </View>

      {!signed ? (
        <View>
          <Text style={styles.legal}>I hereby authorize the repair work and acknowledge the parts/labor charges listed above.</Text>
          <TouchableOpacity style={styles.signBtn} onPress={handleSign}>
            <PenTool color="#fff" size={20} />
            <Text style={styles.signBtnText}>TAP TO DIGITALLY SIGN</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.successArea}>
          <FileCheck color="#10b981" size={48} />
          <Text style={styles.successText}>ESTIMATE APPROVED</Text>
          <TextInput 
            style={styles.input} 
            placeholder="Enter Phone for Copy" 
            placeholderTextColor="#475569"
            keyboardType="phone-pad"
            value={phone}
            onChangeText={setPhone}
          />
          <TouchableOpacity style={styles.smsBtn} onPress={() => alert('Receipt Sent to ' + phone)}>
            <Send color="#fff" size={16} />
            <Text style={styles.smsText}>SEND RECEIPT</Text>
          </TouchableOpacity>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  headerLabel: { color: '#3b82f6', fontWeight: '900', fontSize: 10, marginBottom: 20, letterSpacing: 2 },
  invoiceCard: { backgroundColor: '#0f172a', padding: 20, borderRadius: 16, marginBottom: 30, borderWidth: 1, borderColor: '#1e293b' },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  item: { color: '#94a3b8', fontSize: 14 },
  price: { color: '#fff', fontWeight: 'bold' },
  totalRow: { borderTopWidth: 1, borderTopColor: '#1e293b', paddingTop: 15, marginTop: 5 },
  totalLabel: { color: '#fff', fontWeight: '900' },
  totalPrice: { color: '#10b981', fontWeight: '900', fontSize: 18 },
  legal: { color: '#475569', fontSize: 11, textAlign: 'center', lineHeight: 18, marginBottom: 20 },
  signBtn: { backgroundColor: '#2563eb', padding: 20, borderRadius: 12, flexDirection: 'row', justifyContent: 'center', alignItems: 'center' },
  signBtnText: { color: '#fff', fontWeight: 'bold', marginLeft: 10 },
  successArea: { alignItems: 'center', marginTop: 20 },
  successText: { color: '#10b981', fontWeight: '900', marginTop: 15, marginBottom: 20 },
  input: { backgroundColor: '#0f172a', width: '100%', padding: 15, borderRadius: 12, color: '#fff', borderWidth: 1, borderColor: '#1e293b', marginBottom: 15 },
  smsBtn: { backgroundColor: '#8b5cf6', padding: 15, borderRadius: 12, flexDirection: 'row', width: '100%', justifyContent: 'center', alignItems: 'center' },
  smsText: { color: '#fff', fontWeight: 'bold', marginLeft: 10 }
});