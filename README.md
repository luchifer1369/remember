# ReminderApp ⏰

A beautiful, feature-rich Reminder application built with React Native and Expo. ReminderApp helps you keep track of your tasks, events, and important moments with an elegant user interface, smooth animations, and reliable push notifications.

## ✨ Features

- **Intuitive UI/UX**: Clean, modern design with smooth gradient themes.
- **Light & Dark Mode**: Fully supports system themes with seamless toggling.
- **Local Storage**: All reminders are saved securely on your device using `AsyncStorage`.
- **Push Notifications**: Never miss a task! Schedules local notifications using `expo-notifications`.
- **List & Agenda Views**: Switch between a simple list or a grid/calendar layout to view your upcoming reminders.
- **Repeat & One-time Tasks**: Schedule reminders to trigger once or repeat on specific days.
- **Fluid Animations**: Utilizing `LayoutAnimation` for springy, satisfying interactions when adding, editing, or deleting items.

## 🚀 Technologies Used

- **React Native** - Framework for building native apps using React.
- **Expo** - Platform for making universal native apps for Android, iOS, and the web.
- **Expo Notifications** - For scheduling and handling local push notifications.
- **React Native Safe Area Context** - Flexible handling of safe area insets.
- **AsyncStorage** - Unencrypted, asynchronous, persistent, key-value storage system.
- **Expo Linear Gradient** - For smooth gradient background components.
- **React Native Community DateTimePicker** - Native date & time picker for Android and iOS.
- **Expo Vector Icons (Ionicons)** - High-quality scalable icons.

## 📁 Project Structure

```text
c:\crud\ReminderApp\
├── App.js                         # Main Application Entry Point
├── package.json                   # Project Dependencies & Scripts
├── src/
│   ├── components/                # Reusable UI Components
│   │   ├── AddReminderModal.js    # Modal for creating/editing reminders
│   │   ├── AgendaGrid.js          # Grid layout for Calendar/Agenda view
│   │   ├── Header.js              # Custom Header component with theme toggle
│   │   └── ReminderCard.js        # Individual reminder item display
│   ├── styles/                    # Styling files and themes
│   │   └── theme.js               # Light and Dark color palettes
│   └── utils/                     # Utility functions
│       └── notificationHelper.js  # Push notification configuration & logic
└── ...
```

## 🛠️ Installation & Setup

1. **Clone or Download the Project**
   Make sure you are in the project directory.

2. **Install Dependencies**
   Run the following command to install all required packages:
   ```bash
   npm install
   ```

3. **Start the Expo Development Server**
   ```bash
   npm start
   ```
   Or explicitly for your platform:
   ```bash
   npm run android  # For Android emulator
   npm run ios      # For iOS simulator
   npm run web      # For Web browser
   ```

4. **Run on your Physical Device**
   Download the **Expo Go** app from the App Store (iOS) or Google Play Store (Android). Scan the QR code that appears in your terminal or the Expo DevTools browser window to load the app directly on your device.

## 📱 Screenshots

*(You can add screenshots of your application here by taking captures of the app running in Light and Dark mode)*

## 📝 License

This project is open-source and available under the [MIT License](LICENSE).
