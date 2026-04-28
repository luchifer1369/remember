import React, { useState, useEffect } from 'react';
import { FlatList, TouchableOpacity, StyleSheet, StatusBar, View, Text } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as Notifications from 'expo-notifications';
import AsyncStorage from '@react-native-async-storage/async-storage'; // 1. Import AsyncStorage

import { COLORS } from './src/styles/theme';
import Header from './src/components/Header';
import ReminderCard from './src/components/ReminderCard';
import AddReminderModal from './src/components/AddReminderModal';
import * as notificationHelper from './src/utils/notificationHelper';

export default function App() {
  const [reminders, setReminders] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);

  // 2. Fungsi untuk menyimpan data ke memori HP
  const saveToStorage = async (newData) => {
    try {
      await AsyncStorage.setItem('@reminders_data', JSON.stringify(newData));
    } catch (e) {
      console.error("Gagal menyimpan data", e);
    }
  };

  // 3. Load data dari memori HP saat aplikasi pertama kali dibuka
  useEffect(() => {
    const loadData = async () => {
      try {
        const savedData = await AsyncStorage.getItem('@reminders_data');
        if (savedData !== null) {
          setReminders(JSON.parse(savedData));
        }
      } catch (e) {
        console.error("Gagal memuat data", e);
      }
    };

    loadData();
    notificationHelper.registerForPushNotificationsAsync();
  }, []);

  const handleSave = async (schedule) => {
    try {
      const notificationId = await notificationHelper.scheduleNotification(
        schedule.title,
        schedule.time,
        schedule.type,
        schedule.repeatDays
      );

      const newEntry = {
        id: notificationId,
        title: schedule.title,
        time: schedule.time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        displaySub: schedule.type === 'days' ? 'Rutin' : 'Sekali Saja',
      };
      
      // 4. Perbarui state dan simpan ke Storage
      const updatedReminders = [newEntry, ...reminders];
      setReminders(updatedReminders);
      saveToStorage(updatedReminders); 
      
    } catch (error) {
      alert("Gagal menjadwalkan notifikasi.");
    }
  };

  const handleDelete = async (id) => {
    // Batalkan jadwal notifikasi di sistem agar tidak tetap berbunyi
    await Notifications.cancelScheduledNotificationAsync(id);
    
    // Hapus dari state dan perbarui Storage
    const updatedReminders = reminders.filter(r => r.id !== id);
    setReminders(updatedReminders);
    saveToStorage(updatedReminders);
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent />
        
        <FlatList 
          data={reminders}
          keyExtractor={(item) => item.id}
          ListHeaderComponent={<Header count={reminders.length} />}
          renderItem={({ item }) => (
            <View style={{paddingHorizontal: 20}}>
              {/* 5. Arahkan onDelete ke fungsi handleDelete yang baru */}
              <ReminderCard item={item} onDelete={handleDelete} />
            </View>
          )}
          contentContainerStyle={{paddingBottom: 100}}
        />

        <AddReminderModal visible={modalVisible} onClose={() => setModalVisible(false)} onSave={handleSave} />

        <TouchableOpacity style={styles.fab} onPress={() => setModalVisible(true)}>
          <Ionicons name="add" size={32} color="white" />
        </TouchableOpacity>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  fab: { position: 'absolute', bottom: 40, right: 30, backgroundColor: COLORS.primary, width: 64, height: 64, borderRadius: 32, justifyContent: 'center', alignItems: 'center', elevation: 8 },
});