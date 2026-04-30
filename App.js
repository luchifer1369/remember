import React, { useState, useEffect } from 'react';
import { FlatList, TouchableOpacity, StyleSheet, StatusBar, View, useColorScheme, LayoutAnimation, Platform, UIManager } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient'; 
import * as Notifications from 'expo-notifications';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { LIGHT_COLORS, DARK_COLORS } from './src/styles/theme';
import Header from './src/components/Header';
import ReminderCard from './src/components/ReminderCard';
import AddReminderModal from './src/components/AddReminderModal';
import * as notificationHelper from './src/utils/notificationHelper';

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

export default function App() {
  const systemColorScheme = useColorScheme();
  const [themeMode, setThemeMode] = useState(systemColorScheme || 'light');
  
  const isDarkMode = themeMode === 'dark';
  const COLORS = isDarkMode ? DARK_COLORS : LIGHT_COLORS;

  const [reminders, setReminders] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingItem, setEditingItem] = useState(null); 

  const toggleTheme = async () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    const newTheme = themeMode === 'dark' ? 'light' : 'dark';
    setThemeMode(newTheme); 
    try { await AsyncStorage.setItem('@theme_mode', newTheme); } 
    catch (e) { console.error("Gagal menyimpan tema", e); }
  };

  const saveToStorage = async (newData) => {
    try { await AsyncStorage.setItem('@reminders_data', JSON.stringify(newData)); } 
    catch (e) { console.error(e); }
  };

  useEffect(() => {
    const loadDataAndTheme = async () => {
      try {
        const savedTheme = await AsyncStorage.getItem('@theme_mode');
        if (savedTheme !== null) setThemeMode(savedTheme);

        const savedData = await AsyncStorage.getItem('@reminders_data');
        if (savedData !== null) {
          const parsed = JSON.parse(savedData);
          const now = new Date();
          
          const validReminders = parsed.filter(item => {
            if (item.rawSchedule && item.rawSchedule.type === 'date') {
              const itemTime = new Date(item.rawSchedule.time);
              return itemTime > now; 
            }
            return true; 
          }).map(item => ({
            ...item,
            rawSchedule: item.rawSchedule ? { ...item.rawSchedule, time: new Date(item.rawSchedule.time) } : null
          }));

          setReminders(validReminders);
          
          if (validReminders.length !== parsed.length) {
            saveToStorage(validReminders);
          }
        }
      } catch (e) { console.error(e); }
    };
    
    loadDataAndTheme();
    notificationHelper.registerForPushNotificationsAsync();
  }, []);

  const formatTime = (dateObj) => {
    const h = dateObj.getHours().toString().padStart(2, '0');
    const m = dateObj.getMinutes().toString().padStart(2, '0');
    return `${h}:${m}`;
  };

  const handleSave = async (s) => {
    try {
      if (editingItem) {
        await Notifications.cancelScheduledNotificationAsync(editingItem.id);
      }

      const id = await notificationHelper.scheduleNotification(s.title, s.time, s.type, s.repeatDays);
      
      const newEntry = { 
        id, 
        title: s.title, 
        time: formatTime(s.time), 
        displaySub: s.type === 'days' ? 'RUTIN' : 'SEKALI', 
        rawSchedule: s 
      };
      
      LayoutAnimation.configureNext(LayoutAnimation.Presets.spring);

      let updatedReminders;
      if (editingItem) {
        const filtered = reminders.filter(r => r.id !== editingItem.id);
        updatedReminders = [newEntry, ...filtered];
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

  const Container = LinearGradient;
  const containerProps = isDarkMode ? { colors: COLORS.galaxy, style: { flex: 1 } } : { colors: COLORS.daylight, style: { flex: 1 } };

  return (
    <SafeAreaProvider>
      <Container {...containerProps}>
        <SafeAreaView style={{ flex: 1 }}>
          <StatusBar barStyle={isDarkMode ? "light-content" : "dark-content"} backgroundColor="transparent" translucent />
          
          <FlatList 
            data={reminders}
            keyExtractor={(item) => item.id}
            ListHeaderComponent={
              <Header count={reminders.length} theme={COLORS} isDarkMode={isDarkMode} onToggleTheme={toggleTheme} />
            }
            renderItem={({ item }) => (
              <View style={{paddingHorizontal: 20}}>
                <ReminderCard 
                  item={item} 
                  onDelete={(id) => {
                    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
                    Notifications.cancelScheduledNotificationAsync(id);
                    const filtered = reminders.filter(r => r.id !== id);
                    setReminders(filtered);
                    saveToStorage(filtered);
                  }} 
                  onEdit={() => { setEditingItem({ id: item.id, ...item.rawSchedule }); setModalVisible(true); }} 
                  theme={COLORS} 
                />
              </View>
            )}
            contentContainerStyle={{paddingBottom: 120}}
          />

          <AddReminderModal 
            visible={modalVisible} 
            onClose={() => { setModalVisible(false); setEditingItem(null); }} 
            onSave={handleSave} 
            initialData={editingItem} 
            theme={COLORS} 
          />

          {/* Tombol 3D Tebal */}
          <View style={styles.fabContainer}>
            <TouchableOpacity 
              style={[styles.fab, { 
                backgroundColor: COLORS.primary,
                borderTopColor: COLORS.cardEdge,
                borderBottomColor: COLORS.cardShadow,
              }]} 
              activeOpacity={0.7}
              onPress={() => { setEditingItem(null); setModalVisible(true); }}
            >
              <Ionicons name="add" size={38} color="#FFF" style={{ textShadowColor: 'rgba(0,0,0,0.3)', textShadowOffset: {width: 0, height: 2}, textShadowRadius: 5 }} />
            </TouchableOpacity>
          </View>

        </SafeAreaView>
      </Container>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  fabContainer: { position: 'absolute', bottom: 40, alignSelf: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 20 }, shadowOpacity: 0.4, shadowRadius: 20, elevation: 15 },
  fab: { width: 80, height: 80, borderRadius: 40, justifyContent: 'center', alignItems: 'center', borderWidth: 2, borderTopWidth: 2, borderBottomWidth: 8 }
});