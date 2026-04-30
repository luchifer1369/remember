import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

export default function Header({ count, theme, isDarkMode, onToggleTheme }) {
  const [time, setTime] = useState(new Date());
  
  // Setup Animasi 3D Wobble / Breathing
  const floatAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    
    // Looping Animasi rotasi 3D yang sangat halus
    Animated.loop(
      Animated.sequence([
        Animated.timing(floatAnim, { toValue: 1, duration: 4000, useNativeDriver: true }),
        Animated.timing(floatAnim, { toValue: -1, duration: 4000, useNativeDriver: true })
      ])
    ).start();

    return () => clearInterval(timer);
  }, []);

  // Interpolasi untuk menciptakan efek rotasi 3D
  const rotateX = floatAnim.interpolate({ inputRange: [-1, 1], outputRange: ['-8deg', '8deg'] });
  const rotateY = floatAnim.interpolate({ inputRange: [-1, 1], outputRange: ['-6deg', '6deg'] });
  const translateY = floatAnim.interpolate({ inputRange: [-1, 1], outputRange: [-5, 5] });

  const ClockWrapper = LinearGradient;
  const clockProps = isDarkMode 
    ? { colors: ['#4338CA', '#312E81'], start: {x:0, y:0}, end: {x:1, y:1}, style: styles.clockCard } 
    : { colors: ['#6366F1', '#818CF8'], start: {x:0, y:0}, end: {x:1, y:1}, style: styles.clockCard };

  return (
    <View style={styles.container}>
      <View style={styles.greetingRow}>
        <View>
          <Text style={[styles.greeting, { color: theme.textHeader }]}>Halo, L !</Text>
          <Text style={[styles.subtitle, { color: theme.textSub }]}>{count} Tugas Terjadwal</Text>
        </View>
        <TouchableOpacity onPress={onToggleTheme} style={[styles.themeBtn, { backgroundColor: isDarkMode ? 'rgba(255,255,255,0.1)' : '#FFFFFF' }]}>
          <Ionicons name={isDarkMode ? "sunny" : "moon"} size={20} color={isDarkMode ? "#FDBA74" : "#4F46E5"} />
        </TouchableOpacity>
      </View>

      <Animated.View style={{ 
        transform: [
          { perspective: 1000 }, // Kunci untuk efek 3D
          { rotateX }, 
          { rotateY },
          { translateY }
        ],
        // Shadow 3D yang tebal di bawah jam
        shadowColor: theme.primary,
        shadowOffset: { width: 0, height: 20 },
        shadowOpacity: 0.4,
        shadowRadius: 25,
        elevation: 15
      }}>
        <ClockWrapper {...clockProps}>
          {/* Efek highlight kaca di atas */}
          <View style={styles.glassHighlight} />
          
          <Text style={styles.clockText}>
            {time.getHours().toString().padStart(2,'0')}:{time.getMinutes().toString().padStart(2,'0')}
            <Text style={styles.secondsText}>:{time.getSeconds().toString().padStart(2,'0')}</Text>
          </Text>
          <Text style={styles.dateText}>{time.toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long' })}</Text>
        </ClockWrapper>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { paddingHorizontal: 20, paddingTop: 30, paddingBottom: 30 },
  greetingRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 25 },
  greeting: { fontSize: 26, fontWeight: 'bold' },
  subtitle: { fontSize: 14, marginTop: 2 },
  themeBtn: { width: 45, height: 45, borderRadius: 15, justifyContent: 'center', alignItems: 'center', elevation: 5, shadowColor: '#000', shadowOffset: {width: 0, height: 4}, shadowOpacity: 0.1, shadowRadius: 10 },
  clockCard: { borderRadius: 30, padding: 35, alignItems: 'center', borderWidth: 1, borderColor: 'rgba(255,255,255,0.2)', position: 'relative', overflow: 'hidden' },
  glassHighlight: { position: 'absolute', top: 0, left: 0, right: 0, height: '40%', backgroundColor: 'rgba(255,255,255,0.1)', borderTopLeftRadius: 30, borderTopRightRadius: 30 },
  clockText: { fontSize: 60, fontWeight: '900', color: '#FFF', letterSpacing: 2, textShadowColor: 'rgba(0,0,0,0.3)', textShadowOffset: {width: 0, height: 4}, textShadowRadius: 10 },
  secondsText: { fontSize: 25, color: 'rgba(255,255,255,0.7)' },
  dateText: { fontSize: 14, color: 'rgba(255,255,255,0.9)', marginTop: 10, letterSpacing: 3, textTransform: 'uppercase', fontWeight: 'bold' }
});