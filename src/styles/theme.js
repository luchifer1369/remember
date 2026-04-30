// Kita taruh NEON_COLORS di atas supaya bisa dibaca oleh yang di bawahnya
export const NEON_COLORS = {
  blue: "#00E5FF", // Cyan/Biru Neon
  purple: "#B829EA", // Ungu Neon
  green: "#39FF14", // Hijau Neon
  yellow: "#FFEA00", // Kuning Neon
  orange: "#FF6A00", // Oranye Neon
};

export const LIGHT_COLORS = {
  primary: "#4F46E5",
  background: "#E2E8F0",
  daylight: ["#F1F5F9", "#E2E8F0", "#CBD5E1", "#E2E8F0"],
  white: "#FFFFFF",

  // Efek Glass 3D
  card: "rgba(255, 255, 255, 0.9)",
  cardEdge: "#FFFFFF", // Highlight cahaya dari atas
  cardShadow: "#94A3B8", // Bayangan gelap di bawah

  textHeader: "#0F172A",
  textSub: "#475569",
  danger: "#E11D48",
  overlay: "rgba(15, 23, 42, 0.6)",
  input: "rgba(255, 255, 255, 0.95)",
  border: "rgba(255, 255, 255, 1)",

  // Suntikkan semua warna neon ke sini
  ...NEON_COLORS,
};

export const DARK_COLORS = {
  primary: "#6366F1",
  background: "#020617",
  galaxy: ["#020617", "#0F172A", "#1E1B4B", "#020617"],
  white: "#FFFFFF",

  card: "rgba(30, 41, 59, 0.85)",
  cardEdge: "#334155",
  cardShadow: "#000000",

  textHeader: "#F8FAFC",
  textSub: "#94A3B8",
  danger: "#FDA4AF",
  overlay: "rgba(0,0,0,0.85)",
  input: "rgba(15, 23, 42, 0.9)",
  border: "rgba(71, 85, 105, 0.5)",

  // Suntikkan semua warna neon ke sini juga
  ...NEON_COLORS,
};

export const RADIUS = { s: 12, m: 16, l: 24, xl: 32 };
