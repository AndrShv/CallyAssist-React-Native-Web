import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useEffect, useRef, useState } from 'react';
import {
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  SafeAreaView,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';

import { EmptyState } from '@/components/EmptyState';
import { Notice } from '@/components/FormControls';
import { MessageBubble, TypingBubble } from '@/components/MessageBubble';
import { ScreenHeader, UserAvatar } from '@/components/ScreenHeader';
import { palette, softShadow } from '@/features/theme';
import { Chat, Message } from '@/features/types';

export function HomeScreen({
  userName,
  activeChat,
  messages,
  isSending,
  apiError,
  onSend,
  onChats,
  onNewChat,
  onOpenProfile,
}: {
  userName: string;
  activeChat?: Chat;
  messages: Message[];
  isSending: boolean;
  apiError?: string;
  onSend: (text: string) => void;
  onChats: () => void;
  onNewChat: () => void;
  onOpenProfile: () => void;
}) {
  const [text, setText] = useState('');
  const listRef = useRef<FlatList<Message>>(null);

  useEffect(() => {
    setTimeout(() => listRef.current?.scrollToEnd({ animated: true }), 80);
  }, [messages.length, isSending]);

  function submit() {
    onSend(text);
    setText('');
  }

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.screen}>
        <ScreenHeader
          kicker="Cally"
          title={activeChat?.title ?? 'Новый чат'}
          leftIcon="menu"
          onLeftPress={onChats}
          right={<UserAvatar name={userName} onPress={onOpenProfile} />}
        />

        <FlatList
          ref={listRef}
          data={messages}
          keyExtractor={(item) => item.id}
          contentContainerStyle={messages.length ? styles.messageList : styles.emptyMessageList}
          ListEmptyComponent={<EmptyState onNewChat={onNewChat} />}
          renderItem={({ item }) => <MessageBubble message={item} />}
          ListFooterComponent={isSending ? <TypingBubble /> : null}
          keyboardDismissMode="on-drag"
        />

        <View style={styles.composerWrap}>
          {!!apiError && <Notice tone="error" text={apiError} />}
          <View style={styles.composer}>
            <TextInput
              value={text}
              onChangeText={setText}
              placeholder={isSending ? 'Cally отвечает...' : 'Спросить Cally'}
              placeholderTextColor={palette.tertiary}
              editable={!isSending}
              multiline
              style={styles.composerInput}
              onSubmitEditing={submit}
            />
            <Pressable
              style={[styles.sendButton, isSending && styles.disabledButton]}
              onPress={submit}
              disabled={isSending}>
              <MaterialIcons name="arrow-upward" size={20} color="#FFFFFF" />
            </Pressable>
          </View>
        </View>
      </KeyboardAvoidingView>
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
  messageList: {
    paddingTop: 12,
    paddingBottom: 16,
  },
  emptyMessageList: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  composerWrap: {
    paddingBottom: 14,
    gap: 10,
  },
  composer: {
    minHeight: 56,
    borderRadius: 28,
    backgroundColor: palette.surface,
    borderWidth: 1,
    borderColor: palette.border,
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingLeft: 18,
    paddingRight: 8,
    paddingVertical: 8,
    ...softShadow,
  },
  composerInput: {
    flex: 1,
    maxHeight: 120,
    minHeight: 38,
    paddingTop: 9,
    paddingBottom: 8,
    color: palette.text,
    fontSize: 15,
  },
  sendButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: palette.blue,
  },
  disabledButton: {
    backgroundColor: palette.tertiary,
  },
});
