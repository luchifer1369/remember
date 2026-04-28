import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS } from '../styles/theme';

export default function Header({ count }) {
  // State untuk menyimpan waktu saat ini
  const [time, setTime] = useState(new Date());

  // Efek untuk mengupdate jam setiap 1 detik (1000 milidetik)
  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    // Bersihkan interval saat komponen dilepas agar tidak bocor memori
    return () => clearInterval(timer);
  }, []);

  // Format Waktu agar selalu 2 digit (contoh: 09, bukan 9)
  const hours = time.getHours().toString().padStart(2, '0');
  const minutes = time.getMinutes().toString().padStart(2, '0');
  const seconds = time.getSeconds().toString().padStart(2, '0');
  
  // Format Tanggal Bahasa Indonesia
  const dateString = time.toLocaleDateString('id-ID', { 
    weekday: 'long', 
    day: 'numeric', 
    month: 'long', 
    year: 'numeric' 
  });

  return (
    <View style={styles.container}>
      <View style={styles.greetingRow}>
        <View>
          <Text style={styles.greeting}>Halo, Wincent!</Text>
          <Text style={styles.subtitle}>Kamu punya {count} pengingat aktif</Text>
        </View>
      </View>

      {/* Kartu Jam Digital Real-Time */}
      <View style={styles.clockCard}>
        <Text style={styles.clockText}>
          {hours}:{minutes}<Text style={styles.secondsText}>:{seconds}</Text>
        </Text>
        <Text style={styles.dateText}>{dateString}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingTop: 30, // Sesuaikan jika jarak dengan status bar terlalu jauh/dekat
    paddingBottom: 20,
  },
  greetingRow: {
    marginBottom: 20,
  },
  greeting: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1E293B', // Warna Slate gelap
  },
  subtitle: {
    fontSize: 16,
    color: '#64748B',
    marginTop: 4,
  },
  clockCard: {
    backgroundColor: COLORS.primary || '#4F46E5', // Menggunakan warna Indigo
    borderRadius: 20,
    padding: 25,
    alignItems: 'center',
    justifyContent: 'center',
    // Efek Bayangan (Shadow) agar kartu terlihat melayang
    elevation: 8,
    shadowColor: COLORS.primary || '#4F46E5',
    shadowOpacity: 0.3,
    shadowRadius: 15,
    shadowOffset: { width: 0, height: 8 },
  },
  clockText: {
    fontSize: 52,
    fontWeight: '900',
    color: '#FFFFFF',
    letterSpacing: 2,
    includeFontPadding: false,
  },
  secondsText: {
    fontSize: 24, // Dibuat lebih kecil dari jam & menit agar terlihat estetik
    fontWeight: '600',
    color: 'rgba(255, 255, 255, 0.7)', // Putih transparan
  },
  dateText: {
    fontSize: 14,
    fontWeight: '600',
    color: 'rgba(255, 255, 255, 0.9)',
    marginTop: 8,
    textTransform: 'uppercase',
    letterSpacing: 1,
  }
});