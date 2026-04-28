import * as Notifications from 'expo-notifications';

// 1. Set handler agar notif muncul saat app terbuka
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true, // Pengganti shouldShowAlert
    shouldShowList: true,   // Pengganti shouldShowAlert
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export async function registerForPushNotificationsAsync() {
  const { status } = await Notifications.requestPermissionsAsync();
  if (status !== 'granted') {
    alert('Izin notifikasi ditolak!');
    return false;
  }
  return true;
}

export async function scheduleNotification(title, date, type, repeatDays) {
  let trigger;

  if (type === 'days') {
    // Mode Rutin: Wajib mendefinisikan type "DAILY" untuk Expo SDK 53+
    trigger = {
      type: Notifications.SchedulableTriggerInputTypes.DAILY, 
      hour: date.getHours(),
      minute: date.getMinutes(),
      channelId: 'default', // Tambahan pengaman channel untuk Android
    };
  } else {
    // Mode Sekali Saja: Wajib mendefinisikan type "DATE" untuk Expo SDK 53+
    let triggerDate = new Date(date);
    
    // Mencegah error jika waktu trigger secara tidak sengaja berada di masa lalu
    if (triggerDate <= new Date()) {
      triggerDate = new Date(Date.now() + 10000); 
    }

    trigger = {
      type: Notifications.SchedulableTriggerInputTypes.DATE, 
      date: triggerDate,
      channelId: 'default',
    };
  }

  try {
    const id = await Notifications.scheduleNotificationAsync({
      content: {
        title: `Reminder: ${title}`,
        body: `Waktunya ${title}, Bro!`,
        sound: 'default',
      },
      trigger: trigger, 
    });
    console.log("Notif terjadwal sukses dengan ID:", id);
    return id;
  } catch (error) {
    console.error("Gagal menjadwalkan notifikasi:", error);
    return null;
  }
}