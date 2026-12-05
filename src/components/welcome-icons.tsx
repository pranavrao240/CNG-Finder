import Svg, { Defs, LinearGradient, Path, Rect, Stop } from 'react-native-svg';

export function CngLogoIcon({ size = 88 }: { size?: number }) {
  return (
    <Svg width={size} height={size * 1.12} viewBox="0 0 100 112" fill="none">
      <Defs>
        <LinearGradient id="dropletGradTop" x1="20" y1="6" x2="80" y2="55" gradientUnits="userSpaceOnUse">
          <Stop offset="0%" stopColor="#B8F9CF" />
          <Stop offset="100%" stopColor="#4CE285" />
        </LinearGradient>
        <LinearGradient id="dropletGradRight" x1="78" y1="36" x2="54" y2="104" gradientUnits="userSpaceOnUse">
          <Stop offset="0%" stopColor="#6AF09C" />
          <Stop offset="100%" stopColor="#1DB954" />
        </LinearGradient>
        <LinearGradient id="dropletGradLeft" x1="16" y1="52" x2="52" y2="104" gradientUnits="userSpaceOnUse">
          <Stop offset="0%" stopColor="#8DF5B5" />
          <Stop offset="100%" stopColor="#28C764" />
        </LinearGradient>
      </Defs>

      {/* Top teardrop segment */}
      <Path
        d="M 50 7 C 37 24, 21 43, 17 59 L 25.5 60 C 29 46, 41 30, 50 18 C 58 29, 68 42, 72.5 54 L 81 51 C 75.5 36.5, 62 21, 50 7 Z"
        fill="url(#dropletGradTop)"
      />

      {/* Right & bottom-right curved arc */}
      <Path
        d="M 83 56 L 74.5 59 C 77 73, 70 88, 56 94 L 58.5 102 C 77 95, 87.5 75, 83 56 Z"
        fill="url(#dropletGradRight)"
      />

      {/* Bottom & left curved arc */}
      <Path
        d="M 24.5 65 L 16 64 C 14.5 84, 30 103, 52 103 L 52 94.5 C 34.5 94.5, 23 80, 24.5 65 Z"
        fill="url(#dropletGradLeft)"
      />

      {/* Fuel Pump Silhouette */}
      <Path
        d="M 38 45 C 38 42.8, 39.8 41, 42 41 H 55 C 57.2 41, 59 42.8, 59 45 V 77 H 38 V 45 Z"
        fill="#FFFFFF"
      />
      {/* Pump Screen Cutout */}
      <Rect x="41.5" y="45" width="14" height="10" rx="1.5" fill="#0A2116" />
      {/* Pump Base */}
      <Rect x="35.5" y="76" width="26" height="4" rx="1.2" fill="#FFFFFF" />
      {/* Fuel Nozzle & Hose */}
      <Path
        d="M 59 53 H 62.5 C 64.2 53, 65.5 54.3, 65.5 56 V 69 C 65.5 70.7, 64.2 72, 62.5 72 H 61.5 C 60.4 72, 59.5 71.1, 59.5 70 V 64"
        stroke="#FFFFFF"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M 62 46 L 67 51 L 65.5 55.5"
        stroke="#FFFFFF"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function ArrowRightIcon({ size = 20, color = '#0A1610' }: { size?: number; color?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M5 12H19M19 12L13 6M19 12L13 18"
        stroke={color}
        strokeWidth={2.2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function GoogleLogoIcon({ size = 20 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
        fill="#4285F4"
      />
      <Path
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
        fill="#34A853"
      />
      <Path
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
        fill="#FBBC05"
      />
      <Path
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
        fill="#EA4335"
      />
    </Svg>
  );
}
