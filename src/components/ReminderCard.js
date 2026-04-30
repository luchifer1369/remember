// START: [CARD_IMPORTS]
import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { RADIUS } from "../styles/theme";
// END: [CARD_IMPORTS]

// START: [CARD_MAIN_COMPONENT]
export default function ReminderCard({ item, onEdit, onDelete, theme }) {
  // START: [CARD_COLOR_LOGIC]
  // Ambil warna yang dipilih user, kalau belum ada/jadwal lama, pakai warna primary default
  const cardColor = theme[item.color] || theme.primary;
  // END: [CARD_COLOR_LOGIC]

  // START: [CARD_RENDER]
  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: theme.card,
          borderColor: theme.border,
          borderLeftColor: cardColor, // Ini yang bikin garis warna di pinggir kiri
        },
      ]}>
      <View style={styles.content}>
        {/* START: [CARD_NEON_DOT] */}
        {/* Titik menyala di sebelah teks */}
        <View
          style={[
            styles.colorDot,
            {
              backgroundColor: cardColor,
              shadowColor: cardColor,
            },
          ]}
        />
        {/* END: [CARD_NEON_DOT] */}

        {/* START: [CARD_TEXT_INFO] */}
        <View style={styles.textContainer}>
          <Text
            style={[styles.title, { color: theme.textHeader }]}
            numberOfLines={1}>
            {item.title}
          </Text>
          <Text style={[styles.time, { color: theme.textSub }]}>
            {item.time} • {item.displaySub}
          </Text>
        </View>
        {/* END: [CARD_TEXT_INFO] */}
      </View>

      {/* START: [CARD_ACTIONS] */}
      <View style={styles.actions}>
        <TouchableOpacity
          onPress={onEdit}
          style={[styles.iconBtn, { backgroundColor: theme.input }]}>
          <Ionicons name="pencil" size={18} color={theme.primary} />
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => onDelete(item.id)}
          style={[styles.iconBtn, { backgroundColor: theme.input }]}>
          <Ionicons name="trash" size={18} color={theme.danger} />
        </TouchableOpacity>
      </View>
      {/* END: [CARD_ACTIONS] */}
    </View>
  );
  // END: [CARD_RENDER]
}
// END: [CARD_MAIN_COMPONENT]

// START: [CARD_STYLES]
const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    marginBottom: 15,
    borderRadius: RADIUS.m,
    borderWidth: 1,
    borderLeftWidth: 6, // Ketebalan aksen warna di kiri
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  content: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    paddingRight: 10,
  },
  colorDot: {
    width: 14,
    height: 14,
    borderRadius: 7,
    marginRight: 15,
    // Efek glow
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.9,
    shadowRadius: 8,
    elevation: 6,
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 4,
    letterSpacing: 0.5,
  },
  time: {
    fontSize: 12,
    fontWeight: "800",
    letterSpacing: 1,
  },
  actions: {
    flexDirection: "row",
    gap: 8,
  },
  iconBtn: {
    padding: 10,
    borderRadius: RADIUS.s,
  },
});
// END: [CARD_STYLES]
