import { useState } from 'react';
import { StyleSheet, Text } from 'react-native';

import { AuthFrame } from '@/components/AuthFrame';
import { CircleButton, Input, Notice, PrimaryButton } from '@/components/FormControls';
import { palette } from '@/features/theme';

export function ForgotScreen({
  onBack,
  onCodeSent,
}: {
  onBack: () => void;
  onCodeSent: (email: string) => void;
}) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  function submit() {
    if (!email.trim()) {
      setError('Введи email');
      return;
    }
    onCodeSent(email);
  }

  return (
    <AuthFrame>
      <CircleButton icon="arrow-back-ios-new" onPress={onBack} />
      <Text style={styles.title}>Забыл пароль?</Text>
      <Text style={styles.subtitle}>Введи email, и мы покажем экран подтверждения кода.</Text>
      <Input value={email} onChangeText={setEmail} placeholder="Email" icon="mail-outline" keyboardType="email-address" />
      <PrimaryButton label="Отправить код" onPress={submit} />
      {!!error && <Notice tone="error" text={error} />}
    </AuthFrame>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: palette.text,
    marginTop: 24,
  },
  subtitle: {
    fontSize: 15,
    lineHeight: 22,
    color: palette.secondary,
    marginBottom: 12,
  },
});
