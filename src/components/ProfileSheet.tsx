import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useEffect, useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';

import { palette } from '@/features/theme';
import { Input, PrimaryButton } from './FormControls';

export function ProfileSheet({
  visible,
  userName,
  onChangeName,
  onClose,
  onLogout,
}: {
  visible: boolean;
  userName: string;
  onChangeName: (name: string) => void;
  onClose: () => void;
  onLogout: () => void;
}) {
  const [name, setName] = useState(userName);

  useEffect(() => setName(userName), [userName]);

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable style={styles.scrim} onPress={onClose}>
        <Pressable style={styles.card}>
          <View style={styles.header}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{name[0]?.toUpperCase() ?? 'A'}</Text>
            </View>
            <View style={styles.flex}>
              <Text style={styles.name}>{name}</Text>
              <Text style={styles.meta}>Локальный профиль</Text>
            </View>
          </View>
          <Input value={name} onChangeText={setName} placeholder="Твоё имя" icon="person-outline" />
          <PrimaryButton
            label="Сохранить"
            onPress={() => {
              onChangeName(name);
              onClose();
            }}
          />
          <Pressable style={styles.logoutRow} onPress={onLogout}>
            <MaterialIcons name="logout" size={18} color={palette.red} />
            <Text style={styles.logoutText}>Выйти</Text>
          </Pressable>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  scrim: {
    flex: 1,
    backgroundColor: 'rgba(32, 33, 36, 0.28)',
    justifyContent: 'flex-start',
    alignItems: 'flex-end',
    paddingTop: 72,
    paddingHorizontal: 16,
  },
  card: {
    width: '100%',
    maxWidth: 360,
    borderRadius: 28,
    backgroundColor: palette.surface,
    padding: 18,
    gap: 12,
    shadowColor: '#202124',
    shadowOffset: { width: 0, height: 16 },
    shadowOpacity: 0.18,
    shadowRadius: 30,
    elevation: 8,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: palette.blue,
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  flex: {
    flex: 1,
  },
  name: {
    fontSize: 17,
    fontWeight: '700',
    color: palette.text,
  },
  meta: {
    marginTop: 2,
    fontSize: 13,
    color: palette.secondary,
  },
  logoutRow: {
    height: 46,
    borderRadius: 23,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: '#FCE8E6',
  },
  logoutText: {
    color: palette.red,
    fontSize: 14,
    fontWeight: '700',
  },
});
