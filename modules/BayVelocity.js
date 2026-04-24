import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Clock, Gauge } from 'lucide-react-native';

export default function BayVelocity({ startTime }) {
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      const seconds = Math.floor((new Date() - startTime) / 1000);
      setElapsed(seconds);
    }, 1000);
    return () => clearInterval(timer);
  }, [startTime]);

  const formatTime = (s) => {
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const sec = s % 60;
    return `${h > 0 ? h + ':' : ''}${m < 10 ? '0' + m : m}:${sec < 10 ? '0' + sec : sec}`;
  };

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <Clock color="#3b82f6" size={16} />
        <Text style={styles.label}>TOTAL BAY TIME</Text>
      </View>
      <Text style={styles.timerText}>{formatTime(elapsed)}</Text>
      
      <View style={styles.velocityBar}>
        <View style={[styles.progress, { width: '65%', backgroundColor: elapsed > 7200 ? '#ef4444' : '#10b981' }]} />
      </View>
      <Text style={styles.footer}>VELOCITY: 1.2x (Target 1.5x)</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { backgroundColor: '#0f172a', padding: 15, borderRadius: 12, borderWidth: 1, borderColor: '#1e293b', marginBottom: 15 },
  row: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  label: { color: '#64748b', fontSize: 10, fontWeight: '900', marginLeft: 8 },
  timerText: { color: '#ffffff', fontSize: 32, fontWeight: '900', fontFamily: 'Courier' },
  velocityBar: { height: 4, backgroundColor: '#1e293b', borderRadius: 2, marginVertical: 10, overflow: 'hidden' },
  progress: { height: '100%' },
  footer: { color: '#475569', fontSize: 9, fontWeight: 'bold', textAlign: 'right' }
});