import React, { useState, useEffect } from 'react';
import { FlatList, TouchableOpacity, StyleSheet, StatusBar, View, Text } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context'; // Library baru
import { Ionicons } from '@expo/vector-icons';
import * as Notifications from 'expo-notifications';

import { COLORS } from './src/styles/theme';
import Header from './src/components/Header';
import ReminderCard from './src/components/ReminderCard';
import AddReminderModal from './src/components/AddReminderModal';
import * as notificationHelper from './src/utils/notificationHelper';

export default function App() {
  const [reminders, setReminders] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);

  useEffect(() => {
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
      
      setReminders([newEntry, ...reminders]);
    } catch (error) {
      alert("Notifikasi mungkin terbatas di Expo Go. Gunakan waktu di masa depan.");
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
              <ReminderCard item={item} onDelete={(id) => setReminders(reminders.filter(r => r.id !== id))} />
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