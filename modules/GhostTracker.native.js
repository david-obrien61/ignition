import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ghost, TrendingDown, CircleDollarSign } from 'lucide-react-native';

export default function GhostTracker({ data }) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Ghost color="#94a3b8" size={18} />
        <Text style={styles.headerText}>GHOST RECOVERY ENGINE</Text>
      </View>

      <View style={styles.grid}>
        {/* Core Charges */}
        <View style={styles.statBox}>
          <Text style={styles.label}>UNCLAIMED CORES</Text>
          <Text style={styles.value}>${data.totalCores.toFixed(2)}</Text>
        </View>

        {/* Margin Leakage */}
        <View style={styles.statBox}>
          <View style={styles.row}>
            <TrendingDown color="#ef4444" size={14} />
            <Text style={[styles.label, { marginLeft: 4 }]}>MARGIN LEAKAGE</Text>
          </View>
          <Text style={styles.value}>-${data.marginLeakage.toFixed(2)}</Text>
        </View>
      </View>

      <View style={styles.totalBox}>
        <Text style={styles.totalLabel}>EST. RECOVERABLE REVENUE</Text>
        <Text style={styles.totalValue}>+${data.recoveredProfit.toFixed(2)}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { backgroundColor: '#0f172a', borderRadius: 12, padding: 16, borderLeftWidth: 4, borderLeftColor: '#3b82f6' },
  header: { flexDirection: 'row', alignItems: 'center', marginBottom: 15 },
  headerText: { color: '#94a3b8', fontSize: 10, fontWeight: '900', marginLeft: 8, letterSpacing: 1 },
  grid: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 15 },
  statBox: { width: '48%' },
  row: { flexDirection: 'row', alignItems: 'center' },
  label: { color: '#64748b', fontSize: 9, fontWeight: 'bold' },
  value: { color: '#f8fafc', fontSize: 20, fontWeight: '900', marginTop: 4 },
  totalBox: { borderTopWidth: 1, borderTopColor: '#1e293b', paddingTop: 12 },
  totalLabel: { color: '#3b82f6', fontSize: 9, fontWeight: 'bold', textAlign: 'center' },
  totalValue: { color: '#22c55e', fontSize: 28, fontWeight: '900', textAlign: 'center', marginTop: 2 }
});