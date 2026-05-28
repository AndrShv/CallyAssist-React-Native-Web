import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { palette } from '@/features/theme';

type IconName = keyof typeof MaterialIcons.glyphMap;

export function Input({
  icon,
  ...props
}: React.ComponentProps<typeof TextInput> & { icon: IconName }) {
  return (
    <View style={styles.inputWrap}>
      <MaterialIcons name={icon} size={19} color={palette.secondary} />
      <TextInput placeholderTextColor={palette.tertiary} style={styles.input} {...props} />
    </View>
  );
}

export function PrimaryButton({
  label,
  onPress,
  disabled,
}: {
  label: string;
  onPress: () => void;
  disabled?: boolean;
}) {
  return (
    <Pressable
      style={({ pressed }) => [
        styles.primaryButton,
        disabled && styles.disabledButton,
        pressed && !disabled && styles.pressed,
      ]}
      onPress={onPress}
      disabled={disabled}>
      <Text style={styles.primaryButtonText}>{label}</Text>
    </Pressable>
  );
}

export function CircleButton({ icon, onPress }: { icon: IconName; onPress: () => void }) {
  return (
    <Pressable style={({ pressed }) => [styles.circleButton, pressed && styles.pressed]} onPress={onPress}>
      <MaterialIcons name={icon} size={19} color={palette.text} />
    </Pressable>
  );
}

export function Notice({ tone, text }: { tone: 'error' | 'success'; text: string }) {
  const isError = tone === 'error';

  return (
    <View style={[styles.notice, { backgroundColor: isError ? '#FCE8E6' : '#E6F4EA' }]}>
      <MaterialIcons
        name={isError ? 'error-outline' : 'check-circle-outline'}
        size={17}
        color={isError ? palette.red : palette.green}
      />
      <Text style={[styles.noticeText, { color: isError ? palette.red : palette.green }]}>
        {text}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  inputWrap: {
    minHeight: 52,
    borderRadius: 26,
    backgroundColor: palette.surface,
    borderWidth: 1,
    borderColor: palette.border,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 16,
  },
  input: {
    flex: 1,
    color: palette.text,
    fontSize: 15,
    paddingVertical: 12,
  },
  primaryButton: {
    height: 52,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: palette.blue,
    shadowColor: palette.blue,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.18,
    shadowRadius: 18,
    elevation: 2,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  disabledButton: {
    opacity: 0.6,
  },
  circleButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: palette.surface,
    borderWidth: 1,
    borderColor: palette.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: {
    opacity: 0.72,
    transform: [{ scale: 0.99 }],
  },
  notice: {
    minHeight: 44,
    borderRadius: 16,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  noticeText: {
    flex: 1,
    fontSize: 13,
    fontWeight: '600',
  },
});
