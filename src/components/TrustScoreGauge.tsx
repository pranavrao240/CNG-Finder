import { StyleSheet, Text, View } from 'react-native';
import Svg, { Circle, Defs, LinearGradient, Path, Stop } from 'react-native-svg';

export function ShieldCheckIcon({ size = 40 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M12 2.5L4.5 5.8v5.5c0 5.1 3.2 9.7 7.5 11.2 4.3-1.5 7.5-6.1 7.5-11.2V5.8L12 2.5z"
        fill="#0D3B23"
        stroke="#4ADE80"
        strokeWidth={1.8}
        strokeLinejoin="round"
      />
      <Path
        d="M8.8 12.2l2.1 2.2 4.4-4.5"
        stroke="#FFFFFF"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function LightbulbIcon({ size = 34 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 36 36" fill="none">
      {/* Warm glow rays */}
      <Path
        d="M18 3.5v2.5M7.8 7.8l1.8 1.8M28.2 7.8l-1.8 1.8M4.5 17.5H7M29 17.5h2.5"
        stroke="#FBBF24"
        strokeWidth={1.8}
        strokeLinecap="round"
      />
      {/* Bulb glass */}
      <Path
        d="M18 8.5a7.5 7.5 0 0 0-5.2 12.9c1.1 1.1 1.7 2.2 1.9 3.6h6.6c.2-1.4.8-2.5 1.9-3.6A7.5 7.5 0 0 0 18 8.5z"
        fill="#FCD34D"
        stroke="#F59E0B"
        strokeWidth={1.4}
      />
      {/* Filament highlight */}
      <Path
        d="M15.5 15.5c.8-.9 1.7-1.2 2.5-1.2s1.7.3 2.5 1.2"
        stroke="#FFFBEB"
        strokeWidth={1.6}
        strokeLinecap="round"
      />
      {/* Screw base */}
      <Path
        d="M14.8 25h6.4v2.2a1.2 1.2 0 0 1-1.2 1.2h-4a1.2 1.2 0 0 1-1.2-1.2V25z"
        fill="#94A3B8"
      />
      <Path d="M16 28.4h4v1.4a1.2 1.2 0 0 1-1.2 1.2h-1.6a1.2 1.2 0 0 1-1.2-1.2v-1.4z" fill="#64748B" />
    </Svg>
  );
}

export function TrustScoreGauge({
  score,
  label,
  size = 196,
}: {
  score: number;
  label: string;
  size?: number;
}) {
  const clamped = Math.max(0, Math.min(100, score));
  const strokeWidth = 14;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const progressOffset = circumference - (clamped / 100) * circumference;

  return (
    <View style={[styles.gaugeContainer, { width: size, height: size }]}>
      <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <Defs>
          <LinearGradient id="trustRingGrad" x1="0" y1="0" x2={size} y2={size} gradientUnits="userSpaceOnUse">
            <Stop offset="0%" stopColor="#86EFAC" />
            <Stop offset="45%" stopColor="#34D399" />
            <Stop offset="100%" stopColor="#059669" />
          </LinearGradient>
        </Defs>

        {/* Background ring track */}
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="rgba(255, 255, 255, 0.1)"
          strokeWidth={strokeWidth}
          fill="none"
        />

        {/* Progress arc starting at 12 o'clock */}
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="url(#trustRingGrad)"
          strokeWidth={strokeWidth}
          strokeDasharray={`${circumference} ${circumference}`}
          strokeDashoffset={progressOffset}
          strokeLinecap="round"
          fill="none"
          rotation={-90}
          origin={`${size / 2}, ${size / 2}`}
        />
      </Svg>

      <View style={styles.gaugeCenter}>
        <Text style={styles.scoreText}>{clamped}%</Text>
        <Text style={styles.scoreLabel}>{label}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  gaugeContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  gaugeCenter: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
  scoreText: {
    fontSize: 44,
    lineHeight: 50,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: -0.5,
  },
  scoreLabel: {
    marginTop: 2,
    fontSize: 16,
    fontWeight: '500',
    color: '#D1FAE5',
  },
});
