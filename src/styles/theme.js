import { StatusBar, Platform } from 'react-native';

export const COLORS = {
  primary: '#4F46E5',
  background: '#F8FAFC',
  textHeader: '#1E293B',
  textSub: '#64748B',
  white: '#FFFFFF',
  danger: '#EF4444',
  overlay: 'rgba(0,0,0,0.5)',
};

export const SPACING = {
  m: 20,
  l: 25,
  xl: 30,
  // Fix khusus Poco F6 agar tidak kena lubang kamera
  statusBar: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
};

export const RADIUS = {
  m: 12,
  l: 20,
  xl: 25,
};