import * as Notifications from 'expo-notifications';

// 1. Set handler agar notif muncul saat app terbuka
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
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

export async function scheduleNotification(title, date) {
  const trigger = new Date(date);
  
  // WAJIB: Waktu harus di masa depan, minimal 5 detik dari sekarang
  if (trigger <= new Date()) {
    trigger.setSeconds(trigger.getSeconds() + 10); 
  }

  try {
    const id = await Notifications.scheduleNotificationAsync({
      content: {
        title: `Reminder: ${title}`,
        body: `Waktunya ${title}, Bro!`,
        sound: 'default',
      },
      trigger: trigger, // Pakai objek Date langsung
    });
    console.log("Notif terjadwal dengan ID:", id);
    return id;
  } catch (error) {
    console.error("Gagal total:", error);
    return null;
  }
}
