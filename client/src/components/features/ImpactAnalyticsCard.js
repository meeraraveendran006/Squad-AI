import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS, SHADOWS } from '../../constants/theme';

export default function ImpactAnalyticsCard({ totalHours = "124", drivesCompleted = "18", matchAccuracy = "94%" }) {
  return (
    <View style={[styles.card, SHADOWS.card]}>
      <Text style={styles.heading}>System Operational Impact</Text>
      <View style={styles.statsRow}>
        <View style={styles.statBox}>
          <Text style={styles.statVal}>{totalHours}h</Text>
          <Text style={styles.statLbl}>Volunteered</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.statBox}>
          <Text style={styles.statVal}>{drivesCompleted}</Text>
          <Text style={styles.statLbl}>Drives</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.statBox}>
          <Text style={styles.statVal}>{matchAccuracy}</Text>
          <Text style={styles.statLbl}>Match Fit</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: COLORS.primary, borderRadius: 12, padding: 16, marginVertical: 12 },
  heading: { color: COLORS.secondary, fontSize: 13, fontWeight: 'bold', textTransform: 'uppercase', marginBottom: 12 },
  statsRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  statBox: { flex: 1, alignItems: 'center' },
  statVal: { color: '#FFF', fontSize: 22, fontWeight: 'bold' },
  statLbl: { color: '#E5E7EB', fontSize: 11, marginTop: 2 },
  divider: { width: 1, height: 28, backgroundColor: 'rgba(255,255,255,0.2)' }
});