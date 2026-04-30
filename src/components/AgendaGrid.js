// START: [AGENDA_IMPORTS]
import React, { useState, useMemo, useEffect, useRef } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { RADIUS } from "../styles/theme";
// END: [AGENDA_IMPORTS]

// START: [AGENDA_MAIN_COMPONENT]
export default function AgendaGrid({ reminders = [], theme, isDarkMode }) {
  // START: [AGENDA_DATE_LOGIC]
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [currentTime, setCurrentTime] = useState(new Date());
  const maxDays = 7;

  const scrollViewRef = useRef(null);

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const currentSelected = new Date(selectedDate);
  currentSelected.setHours(0, 0, 0, 0);

  const diffTime = currentSelected.getTime() - today.getTime();
  const diffDays = Math.round(diffTime / (1000 * 3600 * 24));

  const goPrevDay = () => {
    if (diffDays > -maxDays) {
      const prev = new Date(selectedDate);
      prev.setDate(prev.getDate() - 1);
      setSelectedDate(prev);
    }
  };

  const goNextDay = () => {
    if (diffDays < maxDays) {
      const next = new Date(selectedDate);
      next.setDate(next.getDate() + 1);
      setSelectedDate(next);
    }
  };

  const formatDate = (dateObj) => {
    const options = { weekday: "long", day: "numeric", month: "long" };
    return dateObj.toLocaleDateString("id-ID", options).toUpperCase();
  };
  // END: [AGENDA_DATE_LOGIC]

  // START: [AGENDA_DATA_FILTER]
  const dailyReminders = useMemo(() => {
    return reminders
      .filter((r) => {
        if (!r.rawSchedule) return false;

        // 1. Cek Jadwal RUTIN (Berdasarkan Hari)
        if (r.rawSchedule.type === "days" && r.rawSchedule.repeatDays) {
          const selectedDayOfWeek = selectedDate.getDay();
          return r.rawSchedule.repeatDays.includes(selectedDayOfWeek);
        }

        // 2. Cek Jadwal SEKALI (Berdasarkan Tanggal Spesifik)
        if (r.rawSchedule.type === "date" && r.rawSchedule.time) {
          const rDate = new Date(r.rawSchedule.time);
          return (
            rDate.getDate() === selectedDate.getDate() &&
            rDate.getMonth() === selectedDate.getMonth() &&
            rDate.getFullYear() === selectedDate.getFullYear()
          );
        }

        return false;
      })
      .sort(
        (a, b) => new Date(a.rawSchedule.time) - new Date(b.rawSchedule.time),
      );
  }, [reminders, selectedDate]);

  const HOURS = Array.from({ length: 24 }, (_, i) =>
    i.toString().padStart(2, "0"),
  );

  // Efek untuk auto-scroll horizontal yang diperbarui
  useEffect(() => {
    let scrollPosition = 0;

    if (diffDays === 0) {
      // HARI INI: Scroll ke jam saat ini
      const currentHour = new Date().getHours();
      scrollPosition = currentHour * 100; // 100 adalah lebar styles.hourHeader
    } else {
      // HARI LAIN: Scroll ke jam agenda pertama (jika ada)
      if (dailyReminders.length > 0) {
        const firstAgendaHour = new Date(
          dailyReminders[0].rawSchedule.time,
        ).getHours();
        scrollPosition = firstAgendaHour * 100;
      } else {
        // Jika hari tersebut kosong tanpa jadwal, kembali ke 00:00
        scrollPosition = 0;
      }
    }

    setTimeout(() => {
      if (scrollViewRef.current) {
        scrollViewRef.current.scrollTo({
          x: scrollPosition,
          y: 0,
          animated: true,
        });
      }
    }, 500);
  }, [diffDays, dailyReminders]); // Trigger akan jalan saat hari digeser atau data berubah
  // END: [AGENDA_DATA_FILTER]

  // START: [AGENDA_UI_RENDER]
  return (
    <View style={styles.container}>
      {/* START: [AGENDA_DATE_NAVIGATOR] */}
      <View
        style={[
          styles.headerNav,
          { backgroundColor: theme.input, borderColor: theme.border },
        ]}>
        <TouchableOpacity
          onPress={goPrevDay}
          disabled={diffDays <= -maxDays}
          style={styles.navBtn}>
          <Ionicons
            name="chevron-back"
            size={24}
            color={diffDays <= -maxDays ? theme.textSub : theme.primary}
          />
        </TouchableOpacity>

        <View style={styles.dateInfo}>
          <Text style={[styles.dateText, { color: theme.textHeader }]}>
            {formatDate(selectedDate)}
          </Text>
          {diffDays === 0 && (
            <Text style={[styles.todayBadge, { color: theme.primary }]}>
              HARI INI
            </Text>
          )}
        </View>

        <TouchableOpacity
          onPress={goNextDay}
          disabled={diffDays >= maxDays}
          style={styles.navBtn}>
          <Ionicons
            name="chevron-forward"
            size={24}
            color={diffDays >= maxDays ? theme.textSub : theme.primary}
          />
        </TouchableOpacity>
      </View>
      {/* END: [AGENDA_DATE_NAVIGATOR] */}

      {/* START: [AGENDA_TABLE_GRID] */}
      <View style={[styles.gridContainer, { borderColor: theme.border }]}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          ref={scrollViewRef}>
          <View>
            {/* Header Jam (Sumbu X) */}
            <View style={styles.row}>
              <View
                style={[
                  styles.labelCell,
                  { backgroundColor: theme.input, borderColor: theme.border },
                ]}>
                <Text style={[styles.labelHeader, { color: theme.textSub }]}>
                  KEGIATAN
                </Text>
              </View>
              {HOURS.map((hour) => (
                <View
                  key={hour}
                  style={[
                    styles.hourHeader,
                    { backgroundColor: theme.input, borderColor: theme.border },
                  ]}>
                  <Text style={[styles.hourText, { color: theme.textHeader }]}>
                    {hour}:00
                  </Text>
                </View>
              ))}
            </View>

            {/* Baris Kegiatan (Sumbu Y + Data) */}
            {dailyReminders.length > 0 ? (
              dailyReminders.map((agenda, index) => (
                <View key={agenda.id} style={styles.row}>
                  <View
                    style={[styles.labelCell, { borderColor: theme.border }]}>
                    <Text style={{ color: theme.textSub, fontSize: 12 }}>
                      Jadwal {index + 1}
                    </Text>
                  </View>

                  {HOURS.map((hour) => {
                    const agendaHour = new Date(agenda.rawSchedule.time)
                      .getHours()
                      .toString()
                      .padStart(2, "0");
                    const isMatch = agendaHour === hour;
                    const neonColor = theme[agenda.color] || theme.primary;

                    return (
                      <View
                        key={`${agenda.id}-${hour}`}
                        style={[styles.cell, { borderColor: theme.border }]}>
                        {isMatch && (
                          <View
                            style={[
                              styles.neonBox,
                              { backgroundColor: neonColor },
                              isDarkMode && {
                                shadowColor: neonColor,
                                shadowRadius: 10,
                                shadowOpacity: 1,
                                elevation: 10,
                                borderColor: "rgba(255,255,255,0.4)",
                                borderWidth: 1,
                              },
                            ]}>
                            <Text style={styles.neonText} numberOfLines={1}>
                              {agenda.title}
                            </Text>
                          </View>
                        )}
                      </View>
                    );
                  })}
                </View>
              ))
            ) : (
              <View style={styles.emptyState}>
                <Text
                  style={{
                    color: theme.textSub,
                    marginTop: 20,
                    marginLeft: 20,
                  }}>
                  Tidak ada agenda untuk hari ini, Bro.
                </Text>
              </View>
            )}

            {/* GARIS INDIKATOR WAKTU REAL-TIME */}
            {diffDays === 0 && (
              <View
                style={[
                  styles.timeIndicator,
                  {
                    left:
                      80 +
                      currentTime.getHours() * 100 +
                      (currentTime.getMinutes() / 60) * 100,
                  },
                ]}>
                <View style={styles.timeDot} />
                <View style={styles.timeLine} />
              </View>
            )}
          </View>
        </ScrollView>
      </View>
      {/* END: [AGENDA_TABLE_GRID] */}
    </View>
  );
  // END: [AGENDA_UI_RENDER]
}
// END: [AGENDA_MAIN_COMPONENT]

// START: [AGENDA_STYLES]
const styles = StyleSheet.create({
  container: { flex: 1 },
  headerNav: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginHorizontal: 20,
    padding: 10,
    borderRadius: RADIUS.m,
    borderWidth: 1,
    marginBottom: 15,
  },
  navBtn: { padding: 5 },
  dateInfo: { alignItems: "center" },
  dateText: { fontWeight: "900", fontSize: 13, letterSpacing: 1 },
  todayBadge: { fontSize: 10, fontWeight: "bold", marginTop: 2 },
  gridContainer: { borderTopWidth: 1, borderBottomWidth: 1 },
  row: { flexDirection: "row" },
  labelCell: {
    width: 80,
    height: 50,
    justifyContent: "center",
    alignItems: "center",
    borderRightWidth: 1,
    borderBottomWidth: 1,
  },
  labelHeader: { fontSize: 10, fontWeight: "bold" },
  hourHeader: {
    width: 100,
    height: 50,
    justifyContent: "center",
    alignItems: "center",
    borderRightWidth: 1,
    borderBottomWidth: 1,
  },
  hourText: { fontWeight: "bold", fontSize: 14 },
  cell: {
    width: 100,
    height: 60,
    borderRightWidth: 1,
    borderBottomWidth: 1,
    justifyContent: "center",
    paddingHorizontal: 5,
  },
  neonBox: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    alignSelf: "flex-start",
    minWidth: 40,
    maxWidth: 250,
  },
  neonText: { color: "#000", fontWeight: "900", fontSize: 12 },
  emptyState: { height: 100 },

  timeIndicator: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: 10,
    alignItems: 'center',
    zIndex: 10, // Biar menimpa sel lain
  },
  timeDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#FF0055',
    marginTop: 45, // Posisi pas di garis pemisah antara header dan tabel
    shadowColor: '#FF0055',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 5,
    elevation: 5,
  },
  timeLine: {
    width: 2,
    flex: 1,
    backgroundColor: '#FF0055',
    opacity: 0.8,
  
  }
});
// END: [AGENDA_STYLES]
// 332
