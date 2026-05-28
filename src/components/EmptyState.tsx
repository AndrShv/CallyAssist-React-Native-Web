import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { palette } from '@/features/theme';

export function EmptyState({ onNewChat }: { onNewChat: () => void }) {
  return (
    <View style={styles.emptyState}>
      <View style={styles.orb}>
        <MaterialIcons name="auto-awesome" size={36} color="#FFFFFF" />
      </View>
      <Text style={styles.title}>Привет! Я Cally</Text>
      <Text style={styles.subtitle}>Спроси что-нибудь или начни новый разговор.</Text>
      <Pressable style={styles.chip} onPress={onNewChat}>
        <MaterialIcons name="add" size={17} color={palette.blue} />
        <Text style={styles.chipText}>Новый чат</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  emptyState: {
    alignItems: 'center',
    paddingHorizontal: 28,
  },
  orb: {
    width: 76,
    height: 76,
    borderRadius: 38,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: palette.blue,
    marginBottom: 18,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: palette.text,
    textAlign: 'center',
  },
  subtitle: {
    marginTop: 8,
    fontSize: 15,
    color: palette.secondary,
    textAlign: 'center',
    lineHeight: 22,
  },
  chip: {
    marginTop: 18,
    height: 42,
    paddingHorizontal: 16,
    borderRadius: 21,
    backgroundColor: palette.blueSoft,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  chipText: {
    color: palette.blue,
    fontSize: 14,
    fontWeight: '700',
  },
});
