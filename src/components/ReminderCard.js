import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { RADIUS } from '../styles/theme';

export default function ReminderCard({ item, onDelete, onEdit, theme }) {
  // Setup Animasi 3D Flip saat kartu muncul
  const flipAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.spring(flipAnim, {
      toValue: 1,
      friction: 6,
      tension: 40,
      useNativeDriver: true,
    }).start();
  }, []);

  // Kartu berputar dari -90 derajat (tidur) menjadi 0 derajat (berdiri menghadap kita)
  const rotateX = flipAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['-90deg', '0deg']
  });

  return (
    <Animated.View style={[styles.cardContainer, { 
      transform: [
        { perspective: 800 }, 
        { rotateX },
        { scale: flipAnim.interpolate({ inputRange: [0, 1], outputRange: [0.8, 1] }) }
      ] 
    }]}>
      {/* Kartu Utama dengan Ilusi Ketebalan 3D */}
      <View style={[styles.card, { 
        backgroundColor: theme.card,
        borderTopColor: theme.cardEdge,
        borderBottomColor: theme.cardShadow,
      }]}>
        <View>
          <Text style={[styles.cardTime, { color: theme.primary }]}>{item.time}</Text>
          <Text style={[styles.cardTitle, { color: theme.textHeader }]}>{item.title}</Text>
          <View style={[styles.badge, { backgroundColor: theme.primary + '20' }]}>
            <Text style={[styles.cardSub, { color: theme.primary }]}>{item.displaySub}</Text>
          </View>
        </View>
        <View style={styles.actionContainer}>
          <TouchableOpacity onPress={() => onEdit(item)} style={[styles.iconButton, { backgroundColor: theme.primary + '15' }]}>
            <Ionicons name="pencil-outline" size={20} color={theme.primary} />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => onDelete(item.id)} style={[styles.iconButton, { backgroundColor: theme.danger + '15' }]}>
            <Ionicons name="trash-outline" size={20} color={theme.danger} />
          </TouchableOpacity>
        </View>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  cardContainer: { marginBottom: 20 },
  card: { 
    padding: 22, 
    borderRadius: RADIUS.l, 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    borderWidth: 1,
    borderLeftColor: 'rgba(255,255,255,0.1)',
    borderRightColor: 'rgba(255,255,255,0.1)',
    borderTopWidth: 2, // Highlight cahaya
    borderBottomWidth: 6, // Bayangan tebal 3D
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 15 },
    shadowOpacity: 0.15,
    shadowRadius: 15,
    elevation: 8 
  },
  cardTime: { fontSize: 26, fontWeight: '900', marginBottom: 4, letterSpacing: 1 },
  cardTitle: { fontSize: 17, fontWeight: '700', marginBottom: 10 },
  badge: { alignSelf: 'flex-start', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  cardSub: { fontSize: 11, fontWeight: '800', textTransform: 'uppercase', letterSpacing: 1 },
  actionContainer: { flexDirection: 'row', gap: 10 },
  iconButton: { padding: 12, borderRadius: 14 }
});