import { useState } from 'react';
import { StyleSheet, Text } from 'react-native';

import { AuthFrame } from '@/components/AuthFrame';
import { CircleButton, Input, Notice, PrimaryButton } from '@/components/FormControls';
import { palette } from '@/features/theme';

export function RegisterScreen({
  onBack,
  onDone,
}: {
  onBack: () => void;
  onDone: (name: string) => void;
}) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  function submit() {
    if (!name.trim() || !email.trim() || !password.trim()) {
      setError('Заполни все поля');
      return;
    }
    onDone(name);
  }

  return (
    <AuthFrame>
      <CircleButton icon="arrow-back-ios-new" onPress={onBack} />
      <Text style={styles.title}>Создай аккаунт</Text>
      <Text style={styles.subtitle}>Данные сохраняются локально для демо-flow.</Text>
      <Input value={name} onChangeText={setName} placeholder="Имя" icon="person-outline" />
      <Input value={email} onChangeText={setEmail} placeholder="Email" icon="mail-outline" keyboardType="email-address" />
      <Input value={password} onChangeText={setPassword} placeholder="Пароль" icon="lock-outline" secureTextEntry />
      <PrimaryButton label="Зарегистрироваться" onPress={submit} />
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
