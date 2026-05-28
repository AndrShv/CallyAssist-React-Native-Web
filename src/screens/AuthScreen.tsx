import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import * as Haptics from 'expo-haptics';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { AuthFrame } from '@/components/AuthFrame';
import { CallyAvatar } from '@/components/CallyAvatar';
import { Input, Notice, PrimaryButton } from '@/components/FormControls';
import { palette } from '@/features/theme';

export function AuthScreen({
  onLogin,
  onRegister,
  onForgot,
  isLoading,
  apiError,
}: {
  onLogin: (email: string, password: string) => void;
  onRegister: () => void;
  onForgot: () => void;
  isLoading?: boolean;
  apiError?: string;
}) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  function submit() {
    if (!email.trim() || !password.trim()) {
      setError('Заполни email и пароль');
      return;
    }
    setError('');
    onLogin(email.trim(), password);
  }

  return (
    <AuthFrame>
      <CallyAvatar showName />
      <Text style={styles.subtitle}>
        Спокойный AI-ассистент для чатов, планов и быстрых заметок. Войди, чтобы продолжить.
      </Text>

      <Pressable
        style={({ pressed }) => [styles.googleButton, pressed && styles.pressed]}
        onPress={() => {
          Haptics.selectionAsync();
          setError('Google OAuth нужно открыть через backend redirect /oauth2/authorization/google');
        }}>
        <MaterialIcons name="auto-awesome" size={18} color={palette.blue} />
        <Text style={styles.googleButtonText}>Войти через Google</Text>
      </Pressable>

      <View style={styles.dividerRow}>
        <View style={styles.divider} />
        <Text style={styles.dividerText}>или</Text>
        <View style={styles.divider} />
      </View>

      <Input value={email} onChangeText={setEmail} placeholder="Email" icon="mail-outline" keyboardType="email-address" />
      <Input value={password} onChangeText={setPassword} placeholder="Пароль" icon="lock-outline" secureTextEntry />
      <PrimaryButton label={isLoading ? 'Входим...' : 'Войти'} onPress={submit} disabled={isLoading} />

      {!!error && <Notice tone="error" text={error} />}
      {!!apiError && <Notice tone="error" text={apiError} />}

      <Pressable onPress={onForgot} hitSlop={10}>
        <Text style={styles.linkText}>Забыл пароль?</Text>
      </Pressable>
      <View style={styles.footer}>
        <Text style={styles.mutedText}>Нет аккаунта?</Text>
        <Pressable onPress={onRegister}>
          <Text style={styles.linkText}> Зарегистрироваться</Text>
        </Pressable>
      </View>
    </AuthFrame>
  );
}

const styles = StyleSheet.create({
  subtitle: {
    maxWidth: 330,
    alignSelf: 'center',
    marginTop: -2,
    marginBottom: 12,
    fontSize: 15,
    lineHeight: 22,
    color: palette.secondary,
    textAlign: 'center',
  },
  googleButton: {
    height: 52,
    borderRadius: 26,
    backgroundColor: palette.surface,
    borderWidth: 1,
    borderColor: palette.border,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 10,
  },
  googleButtonText: {
    color: palette.text,
    fontSize: 15,
    fontWeight: '600',
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginVertical: 2,
  },
  divider: {
    flex: 1,
    height: 1,
    backgroundColor: palette.border,
  },
  dividerText: {
    color: palette.tertiary,
    fontSize: 13,
  },
  pressed: {
    opacity: 0.72,
    transform: [{ scale: 0.99 }],
  },
  linkText: {
    alignSelf: 'center',
    color: palette.blue,
    fontSize: 14,
    fontWeight: '600',
  },
  mutedText: {
    color: palette.secondary,
    fontSize: 14,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
