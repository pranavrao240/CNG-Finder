import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ArrowRightIcon, CngLogoIcon, GoogleLogoIcon } from '@/components/welcome-icons';

export default function WelcomeScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const handleGetStarted = () => {
    router.replace('/home');
  };

  const handleContinueWithGoogle = () => {
    router.replace('/home');
  };

  return (
    <View style={styles.root}>
      <Image
        source={require('@/assets/images/welcome-bg.jpg')}
        style={StyleSheet.absoluteFill}
        contentFit="cover"
        contentPosition="center"
      />

      <LinearGradient
        colors={['rgba(5, 19, 12, 0.55)', 'rgba(5, 19, 12, 0.0)', 'rgba(5, 19, 12, 0.85)']}
        locations={[0, 0.45, 1]}
        style={StyleSheet.absoluteFill}
        pointerEvents="none"
      />

      <View
        style={[
          styles.content,
          {
            paddingTop: Math.max(insets.top, 24) + 28,
            paddingBottom: Math.max(insets.bottom, 20) + 22,
          },
        ]}>
        <View style={styles.heroSection}>
          <CngLogoIcon size={88} />

          <View style={styles.titleBlock}>
            <Text style={styles.titlePrimary}>CNG</Text>
            <Text style={styles.titleAccent}>Finder</Text>
          </View>

          <Text style={styles.tagline}>Find • Verify • Navigate</Text>
        </View>

        <View style={styles.carSpacer} />

        <View style={styles.actionsSection}>
          <Pressable
            onPress={handleGetStarted}
            accessibilityRole="button"
            accessibilityLabel="Get Started"
            style={({ pressed }) => [styles.primaryButton, pressed && styles.primaryButtonPressed]}>
            <Text style={styles.primaryButtonText}>Get Started</Text>
            <ArrowRightIcon size={20} color="#0A1610" />
          </Pressable>

          <Pressable
            onPress={handleContinueWithGoogle}
            accessibilityRole="button"
            accessibilityLabel="Continue with Google"
            style={({ pressed }) => [styles.googleButton, pressed && styles.googleButtonPressed]}>
            <GoogleLogoIcon size={20} />
            <Text style={styles.googleButtonText}>Continue with Google</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#05130C',
  },
  content: {
    flex: 1,
    width: '100%',
    maxWidth: 440,
    alignSelf: 'center',
    paddingHorizontal: 28,
    justifyContent: 'space-between',
  },
  heroSection: {
    alignItems: 'center',
  },
  titleBlock: {
    alignItems: 'center',
    marginTop: 14,
  },
  titlePrimary: {
    fontSize: 44,
    lineHeight: 48,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: -0.5,
  },
  titleAccent: {
    fontSize: 44,
    lineHeight: 48,
    fontWeight: '800',
    color: '#5CE48E',
    letterSpacing: -0.5,
    marginTop: -2,
  },
  tagline: {
    marginTop: 18,
    fontSize: 16,
    lineHeight: 22,
    fontWeight: '500',
    color: '#E6F1EA',
    letterSpacing: 0.4,
    textAlign: 'center',
  },
  carSpacer: {
    flex: 1,
    minHeight: 160,
  },
  actionsSection: {
    alignItems: 'center',
    gap: 22,
  },
  primaryButton: {
    width: '100%',
    height: 58,
    borderRadius: 999,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.28,
    shadowRadius: 16,
    elevation: 6,
  },
  primaryButtonPressed: {
    opacity: 0.88,
    transform: [{ scale: 0.985 }],
  },
  primaryButtonText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0A1610',
    letterSpacing: 0.1,
  },
  googleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 999,
  },
  googleButtonPressed: {
    opacity: 0.72,
  },
  googleButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#F2F7F4',
    letterSpacing: 0.1,
  },
});
