import React, { useState, useEffect } from 'react';
import { Modal, View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { RADIUS } from '../styles/theme';
import { Ionicons } from '@expo/vector-icons';

export default function AddReminderModal({ visible, onClose, onSave, initialData, theme }) {
  const [title, setTitle] = useState('');
  const [date, setDate] = useState(new Date());
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [mode, setMode] = useState('date'); 
  const [selectedDays, setSelectedDays] = useState([]); 

  // PERBAIKAN 1: Mengembalikan List Hari
  const daysList = [
    { id: 1, label: 'S' }, { id: 2, label: 'S' }, { id: 3, label: 'R' },
    { id: 4, label: 'K' }, { id: 5, label: 'J' }, { id: 6, label: 'S' }, { id: 0, label: 'M' }
  ];

  useEffect(() => {
    if (visible) {
      if (initialData) {
        setTitle(initialData.title || '');
        setDate(initialData.time ? new Date(initialData.time) : new Date());
        setMode(initialData.type || 'date');
        setSelectedDays(initialData.repeatDays || []);
      } else {
        setTitle(''); setDate(new Date()); setMode('date'); setSelectedDays([]);
      }
    }
  }, [visible, initialData]);

  const toggleDay = (id) => {
    if (selectedDays.includes(id)) setSelectedDays(selectedDays.filter(d => d !== id));
    else setSelectedDays([...selectedDays, id]);
  };

  const selectAllDays = () => {
    if (selectedDays.length === 7) setSelectedDays([]);
    else setSelectedDays([1, 2, 3, 4, 5, 6, 0]);
  };

  const handleSave = () => {
    if (!title.trim()) return;
    onSave({ 
      title, 
      time: date, 
      type: mode, 
      repeatDays: mode === 'days' ? selectedDays : null,
      specificDate: mode === 'date' ? date : null,
    });
  };

  return (
    <Modal animationType="slide" transparent={true} visible={visible}>
      {/* PERBAIKAN 4: KeyboardAvoidingView agar input tidak tertutup keyboard */}
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : undefined} 
        style={styles.overlay}
      >
        <View style={[styles.overlayBg, { backgroundColor: theme.overlay }]}>
          <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
            <View style={[styles.content, { backgroundColor: theme.card, borderColor: theme.border }]}>
              <Text style={[styles.title, { color: theme.textHeader }]}>
                {initialData ? 'Edit Pengingat' : 'Konfigurasi Baru'}
              </Text>
              
              <TextInput 
                style={[styles.input, { backgroundColor: theme.input, color: theme.textHeader, borderColor: theme.border }]} 
                placeholder="Aktivitas apa, Bro?" 
                placeholderTextColor={theme.textSub}
                value={title} 
                onChangeText={setTitle} 
              />

              <View style={[styles.modeContainer, { backgroundColor: theme.input }]}>
                <TouchableOpacity 
                  style={[styles.modeBtn, mode === 'date' && { backgroundColor: theme.card }]} 
                  onPress={() => setMode('date')}
                >
                  <Text style={[styles.modeText, { color: mode === 'date' ? theme.primary : theme.textSub }]}>Tanggal</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                  style={[styles.modeBtn, mode === 'days' && { backgroundColor: theme.card }]} 
                  onPress={() => setMode('days')}
                >
                  <Text style={[styles.modeText, { color: mode === 'days' ? theme.primary : theme.textSub }]}>Rutin</Text>
                </TouchableOpacity>
              </View>

              {/* PERBAIKAN 1: Mengembalikan Tampilan Pemilih Hari */}
              {mode === 'days' && (
                <View style={styles.section}>
                  <View style={styles.sectionHeader}>
                    <Text style={[styles.sectionTitle, { color: theme.textHeader }]}>Pilih Hari Rutin</Text>
                    <TouchableOpacity onPress={selectAllDays}>
                      <Text style={[styles.selectAllText, { color: theme.primary }]}>{selectedDays.length === 7 ? 'Hapus Semua' : 'Pilih Semua'}</Text>
                    </TouchableOpacity>
                  </View>
                  <View style={styles.daysRow}>
                    {daysList.map((day, index) => {
                      const isActive = selectedDays.includes(day.id);
                      return (
                         <TouchableOpacity 
                            key={index} 
                            style={[
                              styles.dayCircle, 
                              isActive ? { backgroundColor: theme.primary, borderColor: theme.primary } : { borderColor: theme.border }
                            ]}
                            onPress={() => toggleDay(day.id)}
                          >
                            <Text style={[styles.dayLabel, isActive ? { color: '#FFF' } : { color: theme.textSub }]}>{day.label}</Text>
                          </TouchableOpacity>
                      )
                    })}
                  </View>
                </View>
              )}

              {mode === 'date' && (
                <TouchableOpacity style={[styles.cardPicker, { backgroundColor: theme.input }]} onPress={() => setShowDatePicker(true)}>
                  <Ionicons name="calendar-outline" size={20} color={theme.primary} />
                  <Text style={[styles.pickerText, { color: theme.primary }]}>
                    Tanggal: {date.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                  </Text>
                </TouchableOpacity>
              )}

              <TouchableOpacity style={[styles.cardPicker, { backgroundColor: theme.input }]} onPress={() => setShowTimePicker(true)}>
                <Ionicons name="time-outline" size={20} color={theme.primary} />
                <Text style={[styles.pickerText, { color: theme.primary }]}>
                  Jam: {date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </Text>
              </TouchableOpacity>

              {showDatePicker && (
                <DateTimePicker value={date} mode="date" minimumDate={new Date()} onChange={(e, d) => { setShowDatePicker(false); if(d) setDate(d); }} />
              )}
              {showTimePicker && (
                <DateTimePicker value={date} mode="time" is24Hour={true} onChange={(e, d) => { setShowTimePicker(false); if(d) setDate(d); }} />
              )}

              <View style={styles.buttonRow}>
                <TouchableOpacity style={[styles.btnCancel, { backgroundColor: theme.input }]} onPress={onClose}>
                  <Text style={{ color: theme.textSub, fontWeight: '700' }}>Batal</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.btnSave, { backgroundColor: theme.primary }]} onPress={handleSave}>
                  <Text style={{ color: 'white', fontWeight: '800' }}>Simpan</Text>
                </TouchableOpacity>
              </View>
            </View>
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1 },
  overlayBg: { flex: 1, justifyContent: 'flex-end' },
  scrollContent: { flexGrow: 1, justifyContent: 'flex-end' },
  content: { 
    borderTopLeftRadius: RADIUS.xl, 
    borderTopRightRadius: RADIUS.xl, 
    padding: 25, 
    paddingBottom: 40,
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -10 },
    shadowOpacity: 0.05,
    shadowRadius: 20,
    elevation: 0
  },
  title: { fontSize: 20, fontWeight: '800', marginBottom: 20, textAlign: 'center' },
  input: { padding: 18, borderRadius: RADIUS.m, fontSize: 16, marginBottom: 20, borderWidth: 1 },
  modeContainer: { flexDirection: 'row', borderRadius: 12, padding: 5, marginBottom: 25 },
  modeBtn: { flex: 1, paddingVertical: 10, alignItems: 'center', borderRadius: 8 },
  modeText: { fontWeight: '600' },
  section: { marginBottom: 25 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 15 },
  sectionTitle: { fontWeight: '700' },
  selectAllText: { fontSize: 12, fontWeight: '600' },
  daysRow: { flexDirection: 'row', justifyContent: 'space-between' },
  dayCircle: { width: 40, height: 40, borderRadius: 20, borderWidth: 1, justifyContent: 'center', alignItems: 'center' },
  dayLabel: { fontWeight: 'bold' },
  cardPicker: { flexDirection: 'row', alignItems: 'center', padding: 18, borderRadius: RADIUS.m, marginBottom: 12 },
  pickerText: { marginLeft: 12, fontWeight: '700', fontSize: 15 },
  buttonRow: { flexDirection: 'row', marginTop: 10, gap: 12 },
  btnCancel: { flex: 1, padding: 18, borderRadius: RADIUS.m, alignItems: 'center' },
  btnSave: { flex: 1, padding: 18, borderRadius: RADIUS.m, alignItems: 'center' }
});