import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADIUS } from '../styles/theme';

export default function ReminderCard({ item, onDelete, onEdit }) {
  return (
    <View style={styles.card}>
      <View>
        <Text style={styles.cardTime}>{item.time}</Text>
        <Text style={styles.cardTitle}>{item.title}</Text>
        {item.category ? <Text style={styles.cardCategory}>{item.category}</Text> : null}
      </View>
      <View style={styles.actionContainer}>
        {/* Tombol Edit Baru */}
        <TouchableOpacity onPress={() => onEdit(item)} style={styles.iconButton}>
          <Ionicons name="pencil-outline" size={22} color={COLORS.primary} />
        </TouchableOpacity>
        
        {/* Tombol Hapus Lama */}
        <TouchableOpacity onPress={() => onDelete(item.id)} style={styles.iconButton}>
          <Ionicons name="trash-outline" size={22} color={COLORS.danger} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.white,
    padding: 20,
    borderRadius: RADIUS.l,
    marginBottom: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 10,
  },
  cardTime: { fontSize: 20, fontWeight: '800', color: COLORS.primary },
  cardTitle: { fontSize: 16, fontWeight: '600', color: COLORS.textHeader },
  cardCategory: { fontSize: 12, color: COLORS.textSub },
  actionContainer: {
    flexDirection: 'row',
    gap: 15, // Memberi jarak antara tombol edit dan hapus
  },
  iconButton: {
    padding: 5, // Area sentuh yang lebih nyaman
  }
});