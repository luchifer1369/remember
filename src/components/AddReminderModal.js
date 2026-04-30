// START: [MODAL_IMPORTS]
import React, { useState, useEffect, useRef } from "react";
import {
  Modal,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  LayoutAnimation,
  Animated,
} from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";
import { RADIUS } from "../styles/theme";
import { Ionicons } from "@expo/vector-icons";
// END: [MODAL_IMPORTS]

// START: [MODAL_MAIN_COMPONENT]
export default function AddReminderModal({
  visible,
  onClose,
  onSave,
  initialData,
  theme,
}) {
  // START: [MODAL_STATE]
  const [title, setTitle] = useState("");
  const [date, setDate] = useState(new Date());
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [mode, setMode] = useState("date");
  const [selectedDays, setSelectedDays] = useState([]);
  const [selectedColor, setSelectedColor] = useState("blue");

  // Animasi 3D Entry untuk Modal Content
  const slideAnim = useRef(new Animated.Value(0)).current;

  const daysList = [
    { id: 1, label: "S" },
    { id: 2, label: "S" },
    { id: 3, label: "R" },
    { id: 4, label: "K" },
    { id: 5, label: "J" },
    { id: 6, label: "S" },
    { id: 0, label: "M" },
  ];
  // END: [MODAL_STATE]

  // START: [MODAL_EFFECTS]
  useEffect(() => {
    if (visible) {
      Animated.spring(slideAnim, {
        toValue: 1,
        tension: 50,
        friction: 7,
        useNativeDriver: true,
      }).start();
      if (initialData) {
        setTitle(initialData.title || "");
        setDate(initialData.time ? new Date(initialData.time) : new Date());
        setMode(initialData.type || "date");
        setSelectedDays(initialData.repeatDays || []);
        setSelectedColor(initialData.color || "blue"); // Sinkronisasi warna
      } else {
        setTitle("");
        setDate(new Date());
        setMode("date");
        setSelectedDays([]);
        setSelectedColor("blue"); // Reset warna
      }
    } else {
      slideAnim.setValue(0);
    }
  }, [visible, initialData]);
  // END: [MODAL_EFFECTS]

  // START: [MODAL_HANDLERS]
  const switchMode = (newMode) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setMode(newMode);
  };

  const toggleDay = (id) => {
    if (selectedDays.includes(id))
      setSelectedDays(selectedDays.filter((d) => d !== id));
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
      color: selectedColor,
      repeatDays: mode === "days" ? selectedDays : null,
      specificDate: mode === "date" ? date : null,
    });
  };
  // END: [MODAL_HANDLERS]

  // START: [MODAL_ANIMATION_VARS]
  const rotateX = slideAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ["90deg", "0deg"],
  });
  const translateY = slideAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [300, 0],
  });
  // END: [MODAL_ANIMATION_VARS]

  // START: [MODAL_RENDER]
  return (
    <Modal animationType="fade" transparent={true} visible={visible}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={styles.overlay}>
        <View style={[styles.overlayBg, { backgroundColor: theme.overlay }]}>
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            keyboardShouldPersistTaps="handled">
            <Animated.View
              style={[
                styles.content,
                {
                  backgroundColor: theme.card,
                  borderColor: theme.border,
                  transform: [
                    { perspective: 1000 },
                    { rotateX },
                    { translateY },
                  ],
                },
              ]}>
              {/* START: [MODAL_HEADER] */}
              <View
                style={[styles.handle, { backgroundColor: theme.textSub }]}
              />

              <Text style={[styles.title, { color: theme.textHeader }]}>
                {initialData ? "EDIT JADWAL" : "JADWAL BARU"}
              </Text>
              {/* END: [MODAL_HEADER] */}

              {/* START: [MODAL_FORM_INPUTS] */}
              <TextInput
                style={[
                  styles.input,
                  {
                    backgroundColor: theme.input,
                    color: theme.textHeader,
                    borderColor: theme.border,
                    borderBottomWidth: 4,
                    borderBottomColor: theme.cardShadow,
                  },
                ]}
                placeholder="Aktivitas apa, Bro?"
                placeholderTextColor={theme.textSub}
                value={title}
                onChangeText={setTitle}
              />
              {/* END: [MODAL_FORM_INPUTS] */}

              {/* START: [MODAL_MODE_SWITCH] */}
              <View
                style={[
                  styles.modeContainer,
                  {
                    backgroundColor: theme.input,
                    borderBottomWidth: 4,
                    borderBottomColor: theme.cardShadow,
                  },
                ]}>
                <TouchableOpacity
                  style={[
                    styles.modeBtn,
                    mode === "date" && { backgroundColor: theme.primary },
                  ]}
                  onPress={() => switchMode("date")}>
                  <Text
                    style={[
                      styles.modeText,
                      { color: mode === "date" ? "#FFF" : theme.textSub },
                    ]}>
                    TANGGAL
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[
                    styles.modeBtn,
                    mode === "days" && { backgroundColor: theme.primary },
                  ]}
                  onPress={() => switchMode("days")}>
                  <Text
                    style={[
                      styles.modeText,
                      { color: mode === "days" ? "#FFF" : theme.textSub },
                    ]}>
                    RUTIN
                  </Text>
                </TouchableOpacity>
              </View>
              {/* END: [MODAL_MODE_SWITCH] */}

              {/* START: [MODAL_DAYS_SELECTOR] */}
              {mode === "days" && (
                <View style={styles.section}>
                  <View style={styles.sectionHeader}>
                    <Text
                      style={[
                        styles.sectionTitle,
                        { color: theme.textHeader },
                      ]}>
                      PILIH HARI
                    </Text>
                    <TouchableOpacity onPress={selectAllDays}>
                      <Text
                        style={[
                          styles.selectAllText,
                          { color: theme.primary },
                        ]}>
                        {selectedDays.length === 7
                          ? "HAPUS SEMUA"
                          : "PILIH SEMUA"}
                      </Text>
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
                            isActive
                              ? {
                                  backgroundColor: theme.primary,
                                  borderBottomColor: theme.cardShadow,
                                  borderBottomWidth: 4,
                                }
                              : {
                                  backgroundColor: theme.input,
                                  borderBottomWidth: 2,
                                  borderBottomColor: theme.border,
                                },
                          ]}
                          onPress={() => toggleDay(day.id)}>
                          <Text
                            style={[
                              styles.dayLabel,
                              isActive
                                ? { color: "#FFF" }
                                : { color: theme.textSub },
                            ]}>
                            {day.label}
                          </Text>
                        </TouchableOpacity>
                      );
                    })}
                  </View>
                </View>
              )}
              {/* END: [MODAL_DAYS_SELECTOR] */}

              {/* START: [MODAL_DATE_TIME_PICKERS] */}
              {mode === "date" && (
                <TouchableOpacity
                  style={[
                    styles.cardPicker,
                    {
                      backgroundColor: theme.input,
                      borderBottomWidth: 4,
                      borderBottomColor: theme.cardShadow,
                    },
                  ]}
                  onPress={() => setShowDatePicker(true)}>
                  <View
                    style={[
                      styles.iconBox,
                      { backgroundColor: theme.primary + "20" },
                    ]}>
                    <Ionicons name="calendar" size={24} color={theme.primary} />
                  </View>
                  <Text
                    style={[styles.pickerText, { color: theme.textHeader }]}>
                    {date.toLocaleDateString("id-ID", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </Text>
                </TouchableOpacity>
              )}

              <TouchableOpacity
                style={[
                  styles.cardPicker,
                  {
                    backgroundColor: theme.input,
                    borderBottomWidth: 4,
                    borderBottomColor: theme.cardShadow,
                  },
                ]}
                onPress={() => setShowTimePicker(true)}>
                <View
                  style={[
                    styles.iconBox,
                    { backgroundColor: theme.danger + "20" },
                  ]}>
                  <Ionicons name="time" size={24} color={theme.danger} />
                </View>
                <Text style={[styles.pickerText, { color: theme.textHeader }]}>
                  {date.toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </Text>
              </TouchableOpacity>

              {showDatePicker && (
                <DateTimePicker
                  value={date}
                  mode="date"
                  minimumDate={new Date()}
                  onChange={(e, d) => {
                    setShowDatePicker(false);
                    if (d) setDate(d);
                  }}
                />
              )}
              {showTimePicker && (
                <DateTimePicker
                  value={date}
                  mode="time"
                  is24Hour={true}
                  onChange={(e, d) => {
                    setShowTimePicker(false);
                    if (d) setDate(d);
                  }}
                />
              )}
              {/* END: [MODAL_DATE_TIME_PICKERS] */}

              {/* START: [MODAL_COLOR_PICKER] */}
              <Text
                style={[
                  styles.label,
                  {
                    color: theme.textHeader,
                    marginTop: 20,
                    fontWeight: "900",
                    letterSpacing: 1,
                  },
                ]}>
                WARNA LABEL NEON
              </Text>
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  marginBottom: 10,
                  marginTop: 10,
                }}>
                {["blue", "purple", "green", "yellow", "orange"].map(
                  (colorKey) => {
                    const isActive = selectedColor === colorKey;
                    const colorHex = theme[colorKey] || "#00E5FF";
                    return (
                      <TouchableOpacity
                        key={colorKey}
                        onPress={() => setSelectedColor(colorKey)}
                        style={{
                          width: 44,
                          height: 44,
                          borderRadius: 22,
                          backgroundColor: colorHex,
                          borderWidth: isActive ? 3 : 0,
                          borderColor: theme.textHeader,
                          shadowColor: colorHex,
                          shadowOffset: { width: 0, height: 0 },
                          shadowOpacity: isActive ? 1 : 0,
                          shadowRadius: 10,
                          elevation: isActive ? 10 : 0,
                        }}
                      />
                    );
                  },
                )}
              </View>
              {/* END: [MODAL_COLOR_PICKER] */}

              {/* START: [MODAL_ACTION_BUTTONS] */}
              <View style={styles.buttonRow}>
                <TouchableOpacity
                  style={[
                    styles.btnCancel,
                    {
                      backgroundColor: theme.input,
                      borderBottomWidth: 4,
                      borderBottomColor: theme.border,
                    },
                  ]}
                  onPress={onClose}>
                  <Text
                    style={{
                      color: theme.textSub,
                      fontWeight: "800",
                      letterSpacing: 1,
                    }}>
                    BATAL
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[
                    styles.btnSave,
                    {
                      backgroundColor: theme.primary,
                      borderBottomWidth: 4,
                      borderBottomColor: theme.cardShadow,
                    },
                  ]}
                  onPress={handleSave}>
                  <Text
                    style={{
                      color: "white",
                      fontWeight: "900",
                      letterSpacing: 1,
                    }}>
                    SIMPAN
                  </Text>
                </TouchableOpacity>
              </View>
              {/* END: [MODAL_ACTION_BUTTONS] */}
            </Animated.View>
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
  // END: [MODAL_RENDER]
}
// END: [MODAL_MAIN_COMPONENT]

// START: [MODAL_STYLES]
const styles = StyleSheet.create({
  overlay: { flex: 1 },
  overlayBg: { flex: 1, justifyContent: "flex-end" },
  scrollContent: { flexGrow: 1, justifyContent: "flex-end" },
  content: {
    borderTopLeftRadius: RADIUS.xl,
    borderTopRightRadius: RADIUS.xl,
    padding: 25,
    paddingBottom: 40,
    borderWidth: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -20 },
    shadowOpacity: 0.3,
    shadowRadius: 30,
    elevation: 20,
  },
  handle: {
    width: 50,
    height: 6,
    borderRadius: 3,
    alignSelf: "center",
    marginBottom: 25,
    opacity: 0.3,
  },
  title: {
    fontSize: 22,
    fontWeight: "900",
    marginBottom: 25,
    textAlign: "center",
    letterSpacing: 2,
  },
  label: { fontSize: 12 },
  input: {
    padding: 18,
    borderRadius: RADIUS.m,
    fontSize: 16,
    marginBottom: 20,
    borderWidth: 1,
    fontWeight: "700",
  },
  modeContainer: {
    flexDirection: "row",
    borderRadius: 16,
    padding: 6,
    marginBottom: 25,
    borderWidth: 1,
  },
  modeBtn: {
    flex: 1,
    paddingVertical: 14,
    alignItems: "center",
    borderRadius: 12,
  },
  modeText: { fontWeight: "800", letterSpacing: 1 },
  section: { marginBottom: 25 },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 15,
    alignItems: "center",
  },
  sectionTitle: { fontWeight: "900", letterSpacing: 1 },
  selectAllText: { fontSize: 12, fontWeight: "800", letterSpacing: 1 },
  daysRow: { flexDirection: "row", justifyContent: "space-between" },
  dayCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: "center",
    alignItems: "center",
  },
  dayLabel: { fontWeight: "900" },
  cardPicker: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    borderRadius: RADIUS.m,
    marginBottom: 15,
    borderWidth: 1,
  },
  iconBox: { padding: 12, borderRadius: 14, marginRight: 15 },
  pickerText: { fontWeight: "800", fontSize: 16 },
  buttonRow: { flexDirection: "row", marginTop: 20, gap: 15 },
  btnCancel: {
    flex: 1,
    padding: 20,
    borderRadius: RADIUS.m,
    alignItems: "center",
    borderWidth: 1,
  },
  btnSave: {
    flex: 1,
    padding: 20,
    borderRadius: RADIUS.m,
    alignItems: "center",
  },
});
// END: [MODAL_STYLES]
