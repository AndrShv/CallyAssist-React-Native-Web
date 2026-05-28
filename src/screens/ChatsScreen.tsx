import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { FlatList, Pressable, SafeAreaView, StyleSheet, Text, View } from 'react-native';

import { CircleButton } from '@/components/FormControls';
import { ScreenHeader } from '@/components/ScreenHeader';
import { palette } from '@/features/theme';
import { Chat } from '@/features/types';
import { nowTime } from '@/features/utils';

export function ChatsScreen({
  chats,
  userName,
  onBack,
  onCreate,
  onOpen,
  onDelete,
  onLogout,
}: {
  chats: Chat[];
  userName: string;
  onBack: () => void;
  onCreate: (title?: string) => void;
  onOpen: (chatId: string) => void;
  onDelete: (chatId: string) => void;
  onLogout: () => void;
}) {
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.screen}>
        <ScreenHeader
          kicker={userName}
          title="Чаты"
          leftIcon="arrow-back-ios-new"
          onLeftPress={onBack}
          right={<CircleButton icon="logout" onPress={onLogout} />}
        />

        <Pressable style={styles.newChatCard} onPress={() => onCreate()}>
          <View style={styles.sparkIcon}>
            <MaterialIcons name="auto-awesome" size={18} color={palette.blue} />
          </View>
          <View style={styles.flex}>
            <Text style={styles.newChatTitle}>Новый чат</Text>
            <Text style={styles.newChatSubtitle}>Начать разговор с Cally</Text>
          </View>
          <MaterialIcons name="add" size={22} color={palette.blue} />
        </Pressable>

        <FlatList
          data={chats}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.chatList}
          ListEmptyComponent={<Text style={styles.emptyText}>Нет чатов</Text>}
          renderItem={({ item }) => (
            <Pressable
              style={({ pressed }) => [styles.chatRow, pressed && styles.pressed]}
              onPress={() => onOpen(item.id)}>
              <View style={styles.chatGlyph}>
                <MaterialIcons name="chat-bubble-outline" size={18} color={palette.blue} />
              </View>
              <View style={styles.flex}>
                <Text style={styles.chatTitle} numberOfLines={1}>
                  {item.title}
                </Text>
                <Text style={styles.chatMeta}>
                  {item.status} · {nowTime(item.updatedAt)}
                </Text>
              </View>
              <Pressable style={styles.deleteButton} onPress={() => onDelete(item.id)} hitSlop={10}>
                <MaterialIcons name="delete-outline" size={20} color={palette.tertiary} />
              </Pressable>
            </Pressable>
          )}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },
  screen: {
    flex: 1,
    paddingHorizontal: 18,
  },
  newChatCard: {
    minHeight: 76,
    borderRadius: 24,
    backgroundColor: palette.surface,
    borderWidth: 1,
    borderColor: palette.border,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginVertical: 10,
  },
  sparkIcon: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: palette.blueSoft,
  },
  flex: {
    flex: 1,
  },
  newChatTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: palette.text,
  },
  newChatSubtitle: {
    marginTop: 3,
    fontSize: 13,
    color: palette.secondary,
  },
  chatList: {
    paddingTop: 6,
    paddingBottom: 24,
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 40,
    color: palette.secondary,
  },
  chatRow: {
    minHeight: 74,
    borderRadius: 22,
    backgroundColor: palette.surface,
    borderWidth: 1,
    borderColor: palette.border,
    paddingHorizontal: 14,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  pressed: {
    opacity: 0.72,
    transform: [{ scale: 0.99 }],
  },
  chatGlyph: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: palette.blueSoft,
  },
  chatTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: palette.text,
  },
  chatMeta: {
    marginTop: 3,
    fontSize: 12,
    color: palette.tertiary,
  },
  deleteButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
