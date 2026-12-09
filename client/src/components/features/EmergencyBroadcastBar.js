import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { COLORS } from '../../constants/theme';

export default function EmergencyBroadcastBar({ onTriggerSOS }) {
  return (
    <View style={styles.banner}>
      <View style={{ flex: 1 }}>
        <Text style={styles.title}>🚨 Priority SOS Dispatch</Text>
        <Text style={styles.desc}>Broadcast high-urgency push alerts to nearby volunteers within 5 km.</Text>
      </View>
      <TouchableOpacity style={styles.sosButton} onPress={onTriggerSOS}>
        <Text style={styles.btnText}>Dispatch</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: { backgroundColor: '#FEE2E2', borderLeftWidth: 4, borderLeftColor: COLORS.accentRed, padding: 12, borderRadius: 8, flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  title: { fontSize: 14, fontWeight: 'bold', color: '#991B1B' },
  desc: { fontSize: 11, color: '#7F1D1D', marginTop: 2 },
  sosButton: { backgroundColor: COLORS.accentRed, paddingVertical: 8, paddingHorizontal: 14, borderRadius: 6, marginLeft: 10 },
  btnText: { color: '#FFF', fontWeight: 'bold', fontSize: 12 }
});