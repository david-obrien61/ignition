import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Repeat, UserCheck, Send } from 'lucide-react-native';
import * as Haptics from 'expo-haptics';

export default function IgnitionHandover() {
  const [status, setStatus] = useState('READY');

  const triggerHandover = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setStatus('SENT');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.sectionLabel}>SESSION HANDOVER</Text>
      <View style={styles.summaryCard}>
        <View style={styles.stat}>
          <Text style={styles.val}>$1,240</Text>
          <Text style={styles.lab}>REVENUE</Text>
        </View>
        <View style={styles.stat}>
          <Text style={styles.val}>42m</Text>
          <Text style={styles.lab}>BAY TIME</Text>
        </View>
      </View>

      <View style={styles.targetList}>
        <Text style={styles.targetLabel}>SEND TO:</Text>
        <TouchableOpacity style={styles.targetItem}>
          <UserCheck color="#10b981" size={18} />
          <Text style={styles.targetName}>Service Desk (Front)</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity 
        style={[styles.sendBtn, status === 'SENT' && styles.sentBtn]} 
        onPress={triggerHandover}
        disabled={status === 'SENT'}
      >
        <Send color="#fff" size={18} />
        <Text style={styles.sendBtnText}>
          {status === 'READY' ? 'COMPLETE HANDOVER' : 'HANDOVER SUCCESSFUL'}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  sectionLabel: { color: '#475569', fontSize: 10, fontWeight: '900', letterSpacing: 1, marginBottom: 15 },
  summaryCard: { backgroundColor: '#0f172a', padding: 20, borderRadius: 16, flexDirection: 'row', justifyContent: 'space-around', marginBottom: 20 },
  stat: { alignItems: 'center' },
  val: { color: '#fff', fontSize: 20, fontWeight: '900' },
  lab: { color: '#475569', fontSize: 8, fontWeight: 'bold', marginTop: 4 },
  targetList: { marginBottom: 20 },
  targetLabel: { color: '#475569', fontSize: 9, fontWeight: 'bold', marginBottom: 10 },
  targetItem: { backgroundColor: '#1e293b', padding: 15, borderRadius: 12, flexDirection: 'row', alignItems: 'center' },
  targetName: { color: '#fff', marginLeft: 12, fontWeight: 'bold' },
  sendBtn: { backgroundColor: '#8b5cf6', padding: 18, borderRadius: 12, flexDirection: 'row', justifyContent: 'center', alignItems: 'center' },
  sentBtn: { backgroundColor: '#064e3b' },
  sendBtnText: { color: '#fff', fontWeight: 'bold', marginLeft: 10 }
});