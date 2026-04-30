import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { RADIUS } from '../styles/theme';

export default function ReminderCard({ item, onDelete, onEdit, theme }) {
  return (
    <View style={[styles.card, { backgroundColor: theme.card }]}>
      <View>
        <Text style={[styles.cardTime, { color: theme.primary }]}>{item.time}</Text>
        <Text style={[styles.cardTitle, { color: theme.textHeader }]}>{item.title}</Text>
        <Text style={[styles.cardSub, { color: theme.textSub }]}>{item.displaySub}</Text>
      </View>
      <View style={styles.actionContainer}>
        <TouchableOpacity onPress={() => onEdit(item)} style={styles.iconButton}>
          <Ionicons name="pencil-outline" size={22} color={theme.primary} />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => onDelete(item.id)} style={styles.iconButton}>
          <Ionicons name="trash-outline" size={22} color={theme.danger} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { 
    padding: 22, 
    borderRadius: RADIUS.l, 
    marginBottom: 16, 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.4)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.03,
    shadowRadius: 20,
    elevation: 0 
  },
  cardTime: { fontSize: 22, fontWeight: '800', marginBottom: 2 },
  cardTitle: { fontSize: 16, fontWeight: '600', marginBottom: 4 },
  cardSub: { fontSize: 12, fontWeight: '500' },
  actionContainer: { flexDirection: 'row', gap: 15 },
  iconButton: { padding: 5 }
});