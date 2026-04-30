// START: [APP_IMPORTS]
import React, { useState, useEffect } from "react";
import {
  FlatList,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  View,
  useColorScheme,
  LayoutAnimation,
  Platform,
  UIManager,
  Text,
} from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import * as Notifications from "expo-notifications";
import AsyncStorage from "@react-native-async-storage/async-storage";
import AgendaGrid from "./src/components/AgendaGrid";

import { LIGHT_COLORS, DARK_COLORS } from "./src/styles/theme";
import Header from "./src/components/Header";
import ReminderCard from "./src/components/ReminderCard";
import AddReminderModal from "./src/components/AddReminderModal";
import * as notificationHelper from "./src/utils/notificationHelper";
// END: [APP_IMPORTS]

// START: [APP_ANDROID_CONFIG]
if (
  Platform.OS === "android" &&
  UIManager.setLayoutAnimationEnabledExperimental
) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}
// END: [APP_ANDROID_CONFIG]

// START: [APP_MAIN_COMPONENT]
export default function App() {
  // START: [APP_STATE_THEME]
  const systemColorScheme = useColorScheme();
  const [themeMode, setThemeMode] = useState(systemColorScheme || "light");

  const isDarkMode = themeMode === "dark";
  const COLORS = isDarkMode ? DARK_COLORS : LIGHT_COLORS;
  // END: [APP_STATE_THEME]

  // START: [APP_STATE_DATA]
  const [reminders, setReminders] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [activeTab, setActiveTab] = useState("list");
  // END: [APP_STATE_DATA]

  // START: [APP_THEME_HANDLERS]
  const toggleTheme = async () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    const newTheme = themeMode === "dark" ? "light" : "dark";
    setThemeMode(newTheme);
    try {
      await AsyncStorage.setItem("@theme_mode", newTheme);
    } catch (e) {
      console.error("Gagal menyimpan tema", e);
    }
  };
  // END: [APP_THEME_HANDLERS]

  // START: [APP_STORAGE_LOGIC]
  const saveToStorage = async (newData) => {
    try {
      await AsyncStorage.setItem("@reminders_data", JSON.stringify(newData));
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    const loadDataAndTheme = async () => {
      try {
        const savedTheme = await AsyncStorage.getItem("@theme_mode");
        if (savedTheme !== null) setThemeMode(savedTheme);

        const savedData = await AsyncStorage.getItem("@reminders_data");
        if (savedData !== null) {
          const parsed = JSON.parse(savedData);
          const now = new Date();

          const validReminders = parsed
            .filter((item) => {
              if (item.rawSchedule && item.rawSchedule.type === "date") {
                const itemTime = new Date(item.rawSchedule.time);
                return itemTime > now;
              }
              return true;
            })
            .map((item) => ({
              ...item,
              rawSchedule: item.rawSchedule
                ? { ...item.rawSchedule, time: new Date(item.rawSchedule.time) }
                : null,
            }));

          setReminders(validReminders);

          if (validReminders.length !== parsed.length) {
            saveToStorage(validReminders);
          }
        }
      } catch (e) {
        console.error(e);
      }
    };

    loadDataAndTheme();
    notificationHelper.registerForPushNotificationsAsync();
  }, []);
  // END: [APP_STORAGE_LOGIC]

  // START: [APP_UTILS]
  const formatTime = (dateObj) => {
    const h = dateObj.getHours().toString().padStart(2, "0");
    const m = dateObj.getMinutes().toString().padStart(2, "0");
    return `${h}:${m}`;
  };
  // END: [APP_UTILS]

  // START: [APP_REMINDER_HANDLERS]
  const handleSave = async (s) => {
    try {
      if (editingItem) {
        await Notifications.cancelScheduledNotificationAsync(editingItem.id);
      }

      const id = await notificationHelper.scheduleNotification(
        s.title,
        s.time,
        s.type,
        s.repeatDays,
      );

      const newEntry = {
        id,
        title: s.title,
        time: formatTime(s.time),
        displaySub: s.type === "days" ? "RUTIN" : "SEKALI",
        color: s.color,
        rawSchedule: s,
      };

      LayoutAnimation.configureNext(LayoutAnimation.Presets.spring);

      let updatedReminders;
      if (editingItem) {
        const filtered = reminders.filter((r) => r.id !== editingItem.id);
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
  // END: [APP_REMINDER_HANDLERS]

  // START: [APP_UI_CONFIG]
  const Container = LinearGradient;
  const containerProps = isDarkMode
    ? { colors: COLORS.galaxy, style: { flex: 1 } }
    : { colors: COLORS.daylight, style: { flex: 1 } };
  // END: [APP_UI_CONFIG]

  // START: [APP_RENDER_MAIN]
  return (
    <SafeAreaProvider>
      <LinearGradient
        colors={isDarkMode ? COLORS.galaxy : COLORS.daylight}
        style={{ flex: 1 }}>
        <SafeAreaView style={{ flex: 1 }}>
          <StatusBar
            barStyle={isDarkMode ? "light-content" : "dark-content"}
            backgroundColor="transparent"
            translucent
          />

          <Header
            count={reminders.length}
            theme={COLORS}
            isDarkMode={isDarkMode}
            onToggleTheme={toggleTheme}
          />

          {/* KONTEN DINAMIS BERDASARKAN TAB */}
          <View style={{ flex: 1 }}>
            {activeTab === "list" ? (
              <FlatList
                data={reminders}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                  <View style={{ paddingHorizontal: 20 }}>
                    <ReminderCard
                      item={item}
                      onDelete={(id) => {
                        LayoutAnimation.configureNext(
                          LayoutAnimation.Presets.easeInEaseOut,
                        );
                        const filtered = reminders.filter((r) => r.id !== id);
                        setReminders(filtered);
                        saveToStorage(filtered);
                      }}
                      onEdit={() => {
                        setEditingItem({ id: item.id, ...item.rawSchedule });
                        setModalVisible(true);
                      }}
                      theme={COLORS}
                    />
                  </View>
                )}
                contentContainerStyle={{ paddingBottom: 120 }}
              />
            ) : (
              <AgendaGrid
                reminders={reminders}
                theme={COLORS}
                isDarkMode={isDarkMode}
              />
            )}
          </View>

          {/* START: [APP_BOTTOM_TAB] */}
          <View
            style={[
              styles.tabBar,
              { backgroundColor: COLORS.card, borderColor: COLORS.border },
            ]}>
            <TouchableOpacity
              onPress={() => setActiveTab("list")}
              style={styles.tabItem}>
              <Ionicons
                name="list"
                size={28}
                color={activeTab === "list" ? COLORS.primary : COLORS.textSub}
              />
              <Text
                style={{
                  fontSize: 10,
                  color: activeTab === "list" ? COLORS.primary : COLORS.textSub,
                  fontWeight: "bold",
                }}>
                LIST
              </Text>
            </TouchableOpacity>
            <View style={{ width: 80 }} /> {/* Space untuk FAB di tengah */}
            <TouchableOpacity
              onPress={() => setActiveTab("calendar")}
              style={styles.tabItem}>
              <Ionicons
                name="calendar"
                size={28}
                color={
                  activeTab === "calendar" ? COLORS.primary : COLORS.textSub
                }
              />
              <Text
                style={{
                  fontSize: 10,
                  color:
                    activeTab === "calendar" ? COLORS.primary : COLORS.textSub,
                  fontWeight: "bold",
                }}>
                AGENDA
              </Text>
            </TouchableOpacity>
          </View>
          {/* END: [APP_BOTTOM_TAB] */}

          <AddReminderModal
            visible={modalVisible}
            onClose={() => {
              setModalVisible(false);
              setEditingItem(null);
            }}
            onSave={handleSave}
            initialData={editingItem}
            theme={COLORS}
          />

          <View style={styles.fabContainer}>
            <TouchableOpacity
              style={[
                styles.fab,
                {
                  backgroundColor: COLORS.primary,
                  borderTopColor: COLORS.cardEdge,
                  borderBottomColor: COLORS.cardShadow,
                },
              ]}
              onPress={() => {
                setEditingItem(null);
                setModalVisible(true);
              }}>
              <Ionicons name="add" size={38} color="#FFF" />
            </TouchableOpacity>
          </View>
        </SafeAreaView>
      </LinearGradient>
    </SafeAreaProvider>
  ); // END: [APP_RENDER_MAIN]
}

// START: [APP_STYLES]
const styles = StyleSheet.create({
  fabContainer: {
    position: "absolute",
    bottom: 40,
    alignSelf: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.4,
    shadowRadius: 20,
    elevation: 15,
  },
  fab: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderTopWidth: 2,
    borderBottomWidth: 8,
  },
  tabBar: {
    flexDirection: "row",
    height: 70,
    borderTopWidth: 1,
    paddingBottom: 10,
    justifyContent: "space-around",
    alignItems: "center",
  },
  tabItem: {
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    paddingHorizontal: 20,
    marginBottom: 10,
    marginTop: 10,
  },
  fabContainer: {
    position: "absolute",
    bottom: 35,
    alignSelf: "center",
    zIndex: 10,
  },
  fab: {
    width: 70,
    height: 70,
    borderRadius: 35,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderBottomWidth: 6,
  },
});

// END: [APP_STYLES]
