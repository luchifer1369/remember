import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { COLORS, SPACING } from '../styles/theme';

export default function Header({ count }) {
  return (
    <View style={styles.header}>
      <View>
        <Text style={styles.greeting}>Halo, Wincent!</Text>
        <Text style={styles.subGreeting}>Kamu punya {count} jadwal hari ini.</Text>
      </View>
      <TouchableOpacity style={styles.profileCircle}>
        <Text style={styles.profileText}>W</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: 25,
    paddingTop: SPACING.statusBar + 15, // Padding ekstra buat Poco F6
    paddingBottom: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.background,
  },
  greeting: { fontSize: 24, fontWeight: '700', color: COLORS.textHeader },
  subGreeting: { fontSize: 14, color: COLORS.textSub, marginTop: 4 },
  profileCircle: {
    width: 45, height: 45, borderRadius: 22.5,
    backgroundColor: COLORS.primary, justifyContent: 'center', alignItems: 'center',
  },
  profileText: { color: 'white', fontWeight: 'bold' },
});