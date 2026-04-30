import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

export default function Header({ count, theme, isDarkMode, onToggleTheme }) {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const ClockWrapper = LinearGradient;
  const clockProps = isDarkMode 
    ? { colors: ['#4338CA', '#6D28D9'], start: {x:0, y:0}, end: {x:1, y:0}, style: styles.clockCard } 
    : { colors: ['#6366F1', '#A855F7'], start: {x:0, y:0}, end: {x:1, y:0}, style: styles.clockCard };

  return (
    <View style={styles.container}>
      <View style={styles.greetingRow}>
        <View>
          <Text style={[styles.greeting, { color: theme.textHeader }]}>Halo, L !</Text>
          <Text style={[styles.subtitle, { color: theme.textSub }]}>{count} Tugas Terjadwal</Text>
        </View>
        <TouchableOpacity onPress={onToggleTheme} style={[styles.themeBtn, { backgroundColor: isDarkMode ? 'rgba(255,255,255,0.1)' : '#E2E8F0' }]}>
          <Ionicons name={isDarkMode ? "sunny" : "moon"} size={20} color={isDarkMode ? "#FDBA74" : "#4F46E5"} />
        </TouchableOpacity>
      </View>

      <ClockWrapper {...clockProps}>
        <Text style={styles.clockText}>
          {time.getHours().toString().padStart(2,'0')}:{time.getMinutes().toString().padStart(2,'0')}
          <Text style={styles.secondsText}>:{time.getSeconds().toString().padStart(2,'0')}</Text>
        </Text>
        <Text style={styles.dateText}>{time.toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long' })}</Text>
      </ClockWrapper>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { paddingHorizontal: 20, paddingTop: 30, paddingBottom: 20 },
  greetingRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 25 },
  greeting: { fontSize: 26, fontWeight: 'bold' },
  subtitle: { fontSize: 14, marginTop: 2 },
  themeBtn: { width: 45, height: 45, borderRadius: 15, justifyContent: 'center', alignItems: 'center' },
  clockCard: { borderRadius: 25, padding: 30, alignItems: 'center', elevation: 0, shadowColor: '#000', shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.1, shadowRadius: 20 },
  clockText: { fontSize: 55, fontWeight: '900', color: '#FFF', letterSpacing: 2 },
  secondsText: { fontSize: 25, color: 'rgba(255,255,255,0.6)' },
  dateText: { fontSize: 13, color: 'rgba(255,255,255,0.8)', marginTop: 10, letterSpacing: 2, textTransform: 'uppercase' }
});