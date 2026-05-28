import { useState } from 'react';
import { StyleSheet, Text } from 'react-native';

import { AuthFrame } from '@/components/AuthFrame';
import { CircleButton, Input, Notice, PrimaryButton } from '@/components/FormControls';
import { palette } from '@/features/theme';

export function ResetScreen({
  email,
  onBack,
  onDone,
}: {
  email: string;
  onBack: () => void;
  onDone: () => void;
}) {
  const [code, setCode] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  function submit() {
    if (code.length < 4 || password.length < 6) {
      setError('Код и пароль должны быть заполнены');
      return;
    }
    setError('');
    setSuccess('Пароль успешно изменён');
    setTimeout(onDone, 700);
  }

  return (
    <AuthFrame>
      <CircleButton icon="arrow-back-ios-new" onPress={onBack} />
      <Text style={styles.title}>Введи код</Text>
      <Text style={styles.subtitle}>Код отправлен на {email}</Text>
      <Input value={code} onChangeText={setCode} placeholder="000000" icon="pin" keyboardType="number-pad" />
      <Input value={password} onChangeText={setPassword} placeholder="Новый пароль" icon="lock-outline" secureTextEntry />
      <PrimaryButton label="Сохранить пароль" onPress={submit} />
      {!!error && <Notice tone="error" text={error} />}
      {!!success && <Notice tone="success" text={success} />}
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
