import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Animated,
  Easing,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  useWindowDimensions,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { fetchLoginContent, login } from '../src/api/client';
import { colors } from '../src/theme/colors';

const fallbackContent: Record<string, string> = {
  'login.badge': 'Servicios básicos Ecuador',
  'login.title': 'NoTeOlvides',
  'login.subtitle': 'Paga a tiempo luz, agua, internet y obligaciones SRI.',
  'login.emailLabel': 'Correo electrónico',
  'login.passwordLabel': 'Contraseña',
  'login.submitText': 'Ingresar',
  'login.helper': 'Usuario demo: demo@noteolvides.ec | Clave: password',
};

export default function LoginScreen() {
  const { width } = useWindowDimensions();
  const [content, setContent] = useState<Record<string, string>>(fallbackContent);
  const [email, setEmail] = useState('demo@noteolvides.ec');
  const [password, setPassword] = useState('password');
  const [loading, setLoading] = useState(false);
  const [booting, setBooting] = useState(true);
  const [feedback, setFeedback] = useState('');
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(24)).current;

  useEffect(() => {
    const bootstrap = async () => {
      try {
        const apiContent = await fetchLoginContent();
        setContent({ ...fallbackContent, ...apiContent });
      } catch {
        setFeedback('Cargando contenido local.');
      } finally {
        setBooting(false);
      }
    };

    bootstrap();
  }, []);

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 850,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 850,
        easing: Easing.out(Easing.exp),
        useNativeDriver: true,
      }),
    ]).start();
  }, [fadeAnim, slideAnim]);

  const cardWidth = useMemo(() => (width > 900 ? 460 : Math.min(460, width - 32)), [width]);

  const onLogin = async () => {
    setFeedback('');
    setLoading(true);
    try {
      const response = await login({ email, password });
      setFeedback(`Bienvenido ${response.displayName}`);
    } catch (error) {
      setFeedback(error instanceof Error ? error.message : 'Error desconocido');
    } finally {
      setLoading(false);
    }
  };

  return (
    <LinearGradient colors={[colors.bgTop, colors.bgBottom]} style={styles.background}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.flex}>
        <Animated.View
          style={[
            styles.card,
            { width: cardWidth, opacity: fadeAnim, transform: [{ translateY: slideAnim }] },
          ]}
        >
          <Text style={styles.badge}>{content['login.badge']}</Text>
          <Text style={styles.title}>{content['login.title']}</Text>
          <Text style={styles.subtitle}>{content['login.subtitle']}</Text>

          {booting ? (
            <ActivityIndicator color={colors.accent2} style={styles.loader} />
          ) : (
            <>
              <Text style={styles.label}>{content['login.emailLabel']}</Text>
              <TextInput
                autoCapitalize="none"
                keyboardType="email-address"
                placeholder="usuario@correo.com"
                placeholderTextColor={colors.muted}
                style={styles.input}
                value={email}
                onChangeText={setEmail}
              />

              <Text style={styles.label}>{content['login.passwordLabel']}</Text>
              <TextInput
                secureTextEntry
                placeholder="••••••••"
                placeholderTextColor={colors.muted}
                style={styles.input}
                value={password}
                onChangeText={setPassword}
              />

              <Pressable style={[styles.button, loading && styles.buttonDisabled]} onPress={onLogin}>
                <Text style={styles.buttonText}>{loading ? 'Validando...' : content['login.submitText']}</Text>
              </Pressable>
              <Text style={styles.helper}>{content['login.helper']}</Text>
              {!!feedback && <Text style={styles.feedback}>{feedback}</Text>}
            </>
          )}
        </Animated.View>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 16 },
  background: { flex: 1 },
  card: {
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 24,
    padding: 24,
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 10 },
    elevation: 8,
  },
  badge: {
    color: colors.accent2,
    textTransform: 'uppercase',
    letterSpacing: 1,
    fontWeight: '700',
    fontSize: 12,
    marginBottom: 8,
  },
  title: { color: colors.text, fontSize: 36, fontWeight: '800' },
  subtitle: { color: colors.muted, fontSize: 15, marginTop: 6, marginBottom: 18 },
  label: { color: colors.text, fontSize: 13, marginBottom: 6 },
  input: {
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
    borderRadius: 14,
    color: colors.text,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 14,
  },
  button: {
    marginTop: 6,
    backgroundColor: colors.accent,
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
  },
  buttonDisabled: { opacity: 0.7 },
  buttonText: { color: 'white', fontSize: 16, fontWeight: '700' },
  helper: { color: colors.muted, fontSize: 12, marginTop: 12 },
  feedback: { color: colors.accent2, fontSize: 13, marginTop: 10, fontWeight: '600' },
  loader: { marginVertical: 24 },
});
