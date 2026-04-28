import React, { useState, useEffect } from 'react';
import { FlatList, TouchableOpacity, StyleSheet, StatusBar, View, Text } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as Notifications from 'expo-notifications';
import AsyncStorage from '@react-native-async-storage/async-storage';

// IMPORT DIPERBAIKI (menggunakan ./src/...)
import { COLORS } from './src/styles/theme';
import Header from './src/components/Header';
import ReminderCard from './src/components/ReminderCard';
import AddReminderModal from './src/components/AddReminderModal';
import * as notificationHelper from './src/utils/notificationHelper';

export default function App() {
  const [reminders, setReminders] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingItem, setEditingItem] = useState(null); 

  const saveToStorage = async (newData) => {
    try {
      await AsyncStorage.setItem('@reminders_data', JSON.stringify(newData));
    } catch (e) {
      console.error("Gagal menyimpan data", e);
    }
  };

  useEffect(() => {
    const loadData = async () => {
      try {
        const savedData = await AsyncStorage.getItem('@reminders_data');
        if (savedData !== null) {
          const parsed = JSON.parse(savedData);
          const restored = parsed.map(item => ({
            ...item,
            rawSchedule: item.rawSchedule ? {
              ...item.rawSchedule,
              time: new Date(item.rawSchedule.time)
            } : null
          }));
          setReminders(restored);
        }
      } catch (e) {
        console.error("Gagal memuat data", e);
      }
    };

    loadData();
    notificationHelper.registerForPushNotificationsAsync();
  }, []);

  // FORMAT WAKTU: Hanya Jam dan Menit (Tanpa Detik) untuk tampilan di Card
  const formatTime = (dateObj) => {
    const h = dateObj.getHours().toString().padStart(2, '0');
    const m = dateObj.getMinutes().toString().padStart(2, '0');
    return `${h}:${m}`;
  };

  const handleSave = async (schedule) => {
    try {
      if (editingItem) {
        await Notifications.cancelScheduledNotificationAsync(editingItem.id);
      }

      const notificationId = await notificationHelper.scheduleNotification(
        schedule.title,
        schedule.time,
        schedule.type,
        schedule.repeatDays
      );

      const newEntry = {
        id: notificationId,
        title: schedule.title,
        time: formatTime(schedule.time), 
        displaySub: schedule.type === 'days' ? 'Rutin' : 'Sekali Saja',
        rawSchedule: schedule 
      };
      
      let updatedReminders;
      if (editingItem) {
        updatedReminders = reminders.map(r => r.id === editingItem.id ? newEntry : r);
      } else {
        updatedReminders = [newEntry, ...reminders];
      }

      setReminders(updatedReminders);
      saveToStorage(updatedReminders);
      
      setModalVisible(false);
      setEditingItem(null);
      
    } catch (error) {
      alert("Gagal menjadwalkan notifikasi.");
    }
  };

  const handleDelete = async (id) => {
    await Notifications.cancelScheduledNotificationAsync(id);
    const updatedReminders = reminders.filter(r => r.id !== id);
    setReminders(updatedReminders);
    saveToStorage(updatedReminders);
  };

  const handleEditClick = (item) => {
    if(item.rawSchedule) {
      setEditingItem({ id: item.id, ...item.rawSchedule });
      setModalVisible(true);
    } else {
      alert("Tidak bisa mengedit data versi lama, silakan buat baru.");
    }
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
              <ReminderCard 
                item={item} 
                onDelete={handleDelete} 
                onEdit={() => handleEditClick(item)}
              />
            </View>
          )}
          contentContainerStyle={{paddingBottom: 100}}
        />

        <AddReminderModal 
          visible={modalVisible} 
          onClose={() => {
            setModalVisible(false);
            setEditingItem(null);
          }} 
          onSave={handleSave} 
          initialData={editingItem} 
        />

        <TouchableOpacity style={styles.fab} onPress={() => {
          setEditingItem(null);
          setModalVisible(true);
        }}>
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