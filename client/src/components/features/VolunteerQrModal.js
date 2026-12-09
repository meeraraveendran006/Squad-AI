import React from 'react';
import { View, Text, Modal, TouchableOpacity, StyleSheet } from 'react-native';
import { COLORS } from '../../constants/theme';

export default function VolunteerQrModal({ visible, onClose, userName = "Volunteer" }) {
  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.overlay}>
        <View style={styles.container}>
          <Text style={styles.title}>Digital Volunteer Pass</Text>
          <Text style={styles.subtitle}>{userName}</Text>
          
          {/* Simulated High-Res QR Box */}
          <View style={styles.qrPlaceholder}>
            <Text style={styles.qrText}>[ QR CODE ]</Text>
            <Text style={styles.subQrText}>Show to NGO Lead on arrival</Text>
          </View>

          <TouchableOpacity style={styles.closeBtn} onPress={onClose}>
            <Text style={styles.closeBtnText}>Close Pass</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' },
  container: { width: '85%', backgroundColor: COLORS.cardBg, borderRadius: 16, padding: 24, alignItems: 'center' },
  title: { fontSize: 20, fontWeight: 'bold', color: COLORS.primary },
  subtitle: { fontSize: 14, color: COLORS.textMuted, marginBottom: 20 },
  qrPlaceholder: { width: 200, height: 200, backgroundColor: '#F3F4F6', borderWidth: 2, borderColor: COLORS.primary, borderStyle: 'dashed', borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginBottom: 20 },
  qrText: { fontSize: 18, fontWeight: 'bold', color: COLORS.primary },
  subQrText: { fontSize: 11, color: COLORS.textMuted, marginTop: 8 },
  closeBtn: { backgroundColor: COLORS.primary, paddingVertical: 12, paddingHorizontal: 32, borderRadius: 8 },
  closeBtnText: { color: '#FFF', fontWeight: 'bold' }
});