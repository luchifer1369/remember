import React, { useState, useEffect } from 'react';
import { Modal, View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { COLORS, RADIUS } from '../styles/theme';
import { Ionicons } from '@expo/vector-icons';

// Tambahkan initialData di props
export default function AddReminderModal({ visible, onClose, onSave, initialData }) {
  const [title, setTitle] = useState('');
  const [date, setDate] = useState(new Date());
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);
  
  const [mode, setMode] = useState('date'); // 'date' atau 'days'
  const [selectedDays, setSelectedDays] = useState([]); // Array hari (0-6)

  const daysList = [
    { id: 1, label: 'S', full: 'Senin' },
    { id: 2, label: 'S', full: 'Selasa' },
    { id: 3, label: 'R', full: 'Rabu' },
    { id: 4, label: 'K', full: 'Kamis' },
    { id: 5, label: 'J', full: 'Jumat' },
    { id: 6, label: 'S', full: 'Sabtu' },
    { id: 0, label: 'M', full: 'Minggu' },
  ];

  // Efek ini berjalan otomatis saat Modal dibuka, mengecek apakah ini mode Edit atau Tambah Baru
  useEffect(() => {
    if (visible) {
      if (initialData) {
        // Mode Edit: Isi form dengan data lama
        setTitle(initialData.title || '');
        setDate(initialData.time ? new Date(initialData.time) : new Date());
        setMode(initialData.type || 'date');
        setSelectedDays(initialData.repeatDays || []);
      } else {
        // Mode Tambah: Kosongkan form
        setTitle('');
        setDate(new Date());
        setMode('date');
        setSelectedDays([]);
      }
    }
  }, [visible, initialData]);

  const toggleDay = (id) => {
    if (selectedDays.includes(id)) {
      setSelectedDays(selectedDays.filter(d => d !== id));
    } else {
      setSelectedDays([...selectedDays, id]);
    }
  };

  const selectAllDays = () => {
    if (selectedDays.length === 7) setSelectedDays([]);
    else setSelectedDays([1, 2, 3, 4, 5, 6, 0]);
  };

  const handleSave = () => {
    if (!title.trim()) return;
    const schedule = {
      title,
      time: date,
      type: mode,
      repeatDays: mode === 'days' ? selectedDays : null,
      specificDate: mode === 'date' ? date : null,
    };
    onSave(schedule);
    // Modal ditutup via onClose dari App.js
  };

  return (
    <Modal animationType="slide" transparent={true} visible={visible}>
      <View style={styles.overlay}>
        <View style={styles.content}>
          <Text style={styles.title}>
            {initialData ? 'Edit Pengingat' : 'Konfigurasi Pengingat'}
          </Text>
          
          <TextInput 
            style={styles.input} 
            placeholder="Aktivitas apa, Bro?" 
            placeholderTextColor="#94A3B8"
            value={title} 
            onChangeText={setTitle} 
          />

          {/* Mode Selector */}
          <View style={styles.modeContainer}>
            <TouchableOpacity 
              style={[styles.modeBtn, mode === 'date' && styles.modeBtnActive]} 
              onPress={() => setMode('date')}
            >
              <Text style={[styles.modeText, mode === 'date' && styles.modeTextActive]}>Pilih Tanggal</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.modeBtn, mode === 'days' && styles.modeBtnActive]} 
              onPress={() => setMode('days')}
            >
              <Text style={[styles.modeText, mode === 'days' && styles.modeTextActive]}>Pilih Hari</Text>
            </TouchableOpacity>
          </View>

          {/* Section: Pilih Hari */}
          {mode === 'days' && (
            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>Pilih Hari Rutin</Text>
                <TouchableOpacity onPress={selectAllDays}>
                  <Text style={styles.selectAllText}>{selectedDays.length === 7 ? 'Hapus Semua' : 'Pilih Semua'}</Text>
                </TouchableOpacity>
              </View>
              <View style={styles.daysRow}>
                {daysList.map((day) => (
                  <TouchableOpacity 
                    key={day.id} 
                    style={[styles.dayCircle, selectedDays.includes(day.id) && styles.dayCircleActive]}
                    onPress={() => toggleDay(day.id)}
                  >
                    <Text style={[styles.dayLabel, selectedDays.includes(day.id) && styles.dayLabelActive]}>{day.label}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          )}

          {/* Section: Pilih Tanggal */}
          {mode === 'date' && (
            <TouchableOpacity style={styles.cardPicker} onPress={() => setShowDatePicker(true)}>
              <Ionicons name="calendar-outline" size={20} color={COLORS.primary} />
              <Text style={styles.pickerText}>
                Tanggal: {date.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
              </Text>
            </TouchableOpacity>
          )}

          {/* Jam Picker (Selalu Muncul) - Diperbarui Menampilkan Detik di Form Modal */}
          <TouchableOpacity style={styles.cardPicker} onPress={() => setShowTimePicker(true)}>
            <Ionicons name="time-outline" size={20} color={COLORS.primary} />
            <Text style={styles.pickerText}>
              Jam: {date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
            </Text>
          </TouchableOpacity>

          {showDatePicker && (
            <DateTimePicker value={date} mode="date" minimumDate={new Date()} onChange={(e, d) => { setShowDatePicker(false); if(d) setDate(d); }} />
          )}
          {showTimePicker && (
            <DateTimePicker value={date} mode="time" is24Hour={true} onChange={(e, d) => { setShowTimePicker(false); if(d) setDate(d); }} />
          )}

          <View style={styles.buttonRow}>
            <TouchableOpacity style={styles.btnCancel} onPress={onClose}><Text style={styles.btnCancelText}>Batal</Text></TouchableOpacity>
            <TouchableOpacity style={styles.btnSave} onPress={handleSave}>
              <Text style={styles.btnSaveText}>
                {initialData ? 'Simpan Edit' : 'Pasang Notif'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: COLORS.overlay, justifyContent: 'flex-end' },
  content: { backgroundColor: COLORS.white, borderTopLeftRadius: RADIUS.xl, borderTopRightRadius: RADIUS.xl, padding: 25, paddingBottom: 40 },
  title: { fontSize: 20, fontWeight: '800', color: COLORS.textHeader, marginBottom: 20, textAlign: 'center' },
  input: { backgroundColor: '#F1F5F9', padding: 18, borderRadius: 15, fontSize: 16, color: COLORS.textHeader, marginBottom: 20 },
  
  modeContainer: { flexDirection: 'row', backgroundColor: '#F1F5F9', borderRadius: 12, padding: 5, marginBottom: 25 },
  modeBtn: { flex: 1, paddingVertical: 10, alignItems: 'center', borderRadius: 8 },
  modeBtnActive: { backgroundColor: COLORS.white, elevation: 2 },
  modeText: { color: COLORS.textSub, fontWeight: '600' },
  modeTextActive: { color: COLORS.primary },

  section: { marginBottom: 25 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 15 },
  sectionTitle: { fontWeight: '700', color: COLORS.textHeader },
  selectAllText: { color: COLORS.primary, fontSize: 12, fontWeight: '600' },
  
  daysRow: { flexDirection: 'row', justifyContent: 'space-between' },
  dayCircle: { width: 40, height: 40, borderRadius: 20, borderWidth: 1, borderColor: '#E2E8F0', justifyContent: 'center', alignItems: 'center' },
  dayCircleActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  dayLabel: { color: COLORS.textSub, fontWeight: 'bold' },
  dayLabelActive: { color: 'white' },

  cardPicker: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#EEF2FF', padding: 18, borderRadius: 15, marginBottom: 12 },
  pickerText: { marginLeft: 12, color: COLORS.primary, fontWeight: '700', fontSize: 15 },

  buttonRow: { flexDirection: 'row', marginTop: 10, gap: 12 },
  btnCancel: { flex: 1, padding: 18, borderRadius: 15, alignItems: 'center', backgroundColor: '#F1F5F9' },
  btnCancelText: { color: COLORS.textSub, fontWeight: '700' },
  btnSave: { flex: 1, padding: 18, borderRadius: 15, alignItems: 'center', backgroundColor: COLORS.primary },
  btnSaveText: { color: 'white', fontWeight: '800' },
});