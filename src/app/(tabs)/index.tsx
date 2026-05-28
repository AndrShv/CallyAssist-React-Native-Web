import * as Haptics from 'expo-haptics';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { GeminiBackdrop } from '@/components/GeminiBackdrop';
import { ProfileSheet } from '@/components/ProfileSheet';
import { AuthScreen } from '@/screens/AuthScreen';
import { ChatsScreen } from '@/screens/ChatsScreen';
import { ForgotScreen } from '@/screens/ForgotScreen';
import { HomeScreen } from '@/screens/HomeScreen';
import { RegisterScreen } from '@/screens/RegisterScreen';
import { ResetScreen } from '@/screens/ResetScreen';
import { palette } from '@/features/theme';
import { AppMode, Chat, Message, User } from '@/features/types';
import { makeId } from '@/features/utils';
import { api } from '@/services/api';

export default function CallyApp() {
  const [mode, setMode] = useState<AppMode>('login');
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState('');
  const [userName, setUserName] = useState('Гость');
  const [emailForReset, setEmailForReset] = useState('');
  const [chats, setChats] = useState<Chat[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [activeChatId, setActiveChatId] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [isAuthLoading, setIsAuthLoading] = useState(false);
  const [apiError, setApiError] = useState('');
  const [profileOpen, setProfileOpen] = useState(false);

  const activeChat = chats.find((chat) => chat.id === activeChatId) ?? chats[0];
  const chatMessages = messages.filter((message) => message.chatId === activeChat?.id);

  async function finishAuth(nextToken: string, nextUser: User) {
    Haptics.selectionAsync();
    setToken(nextToken);
    setUser(nextUser);
    setUserName(nextUser.username || nextUser.email.split('@')[0] || 'User');
    setMessages([]);
    setApiError('');

    try {
      const remoteChats = await api.listChats(nextUser.id, nextToken);
      setChats(remoteChats);
      setActiveChatId(remoteChats[0]?.id ?? '');
      if (remoteChats[0]) {
        const remoteMessages = await api.listMessages(remoteChats[0].id, nextToken);
        setMessages(remoteMessages);
      }
    } catch (error) {
      setChats([]);
      setActiveChatId('');
      setApiError(readError(error));
    }

    setMode('home');
  }

  async function signIn(email: string, password: string) {
    setIsAuthLoading(true);
    setApiError('');

    try {
      const session = await api.login(email, password);
      await finishAuth(session.token, session.user);
    } catch (error) {
      setApiError(readError(error));
    } finally {
      setIsAuthLoading(false);
    }
  }

  async function register(username: string, email: string, password: string) {
    setIsAuthLoading(true);
    setApiError('');

    try {
      const session = await api.register(username, email, password);
      await finishAuth(session.token, session.user);
    } catch (error) {
      setApiError(readError(error));
    } finally {
      setIsAuthLoading(false);
    }
  }

  async function createChat(title?: string) {
    if (!user) {
      setMode('login');
      return '';
    }

    const chatTitle = title?.trim() || `Новый чат ${chats.length + 1}`;
    const optimisticChat: Chat = {
      id: makeId('chat'),
      title: chatTitle,
      status: 'ACTIVE',
      updatedAt: new Date().toISOString(),
      subscriptionPlan: user.subscriptionPlan,
      circumstances: 'ACTIVE',
    };

    setChats((current) => [optimisticChat, ...current]);
    setActiveChatId(optimisticChat.id);
    setMode('home');

    try {
      const remoteChat = await api.createChat(user.id, chatTitle, user.subscriptionPlan, token);
      setChats((current) =>
        current.map((chat) => (chat.id === optimisticChat.id ? remoteChat : chat))
      );
      setActiveChatId(remoteChat.id);
      return remoteChat.id;
    } catch (error) {
      setApiError(readError(error));
      return optimisticChat.id;
    }
  }

  async function deleteChat(chatId: string) {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setChats((current) => {
      const next = current.filter((chat) => chat.id !== chatId);
      if (activeChatId === chatId) {
        setActiveChatId(next[0]?.id ?? '');
      }
      return next;
    });
    setMessages((current) => current.filter((message) => message.chatId !== chatId));

    try {
      await api.deleteChat(chatId, token);
    } catch (error) {
      setApiError(readError(error));
    }
  }

  async function openChat(chatId: string) {
    setActiveChatId(chatId);
    setMode('home');
    setApiError('');

    try {
      const remoteMessages = await api.listMessages(chatId, token);
      setMessages((current) => [
        ...current.filter((message) => message.chatId !== chatId),
        ...remoteMessages,
      ]);
    } catch (error) {
      setApiError(readError(error));
    }
  }

  async function sendMessage(text: string) {
    const trimmed = text.trim();
    if (!trimmed || isSending || !user) return;

    const chatId = activeChat?.id ?? (await createChat('Новый чат'));
    if (!chatId) return;
    const createdAt = new Date().toISOString();
    const userMessage: Message = {
      id: makeId('msg'),
      chatId,
      role: 'user',
      text: trimmed,
      createdAt,
    };

    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setIsSending(true);
    setApiError('');
    setMessages((current) => [...current, userMessage]);
    setChats((current) =>
      current.map((chat) =>
        chat.id === chatId
          ? { ...chat, title: chat.title || trimmed.slice(0, 32), updatedAt: createdAt }
          : chat
      )
    );

    try {
      await api.sendChatMessage(chatId, user.id, trimmed, 'TEXT', token);
      const reply = await api.processAi(trimmed, user.id);
      await api.sendChatMessage(chatId, user.id, reply, 'ASSISTANT', token);
      setMessages((current) => [
        ...current,
        {
          id: makeId('msg'),
          chatId,
          role: 'assistant',
          text: reply,
          createdAt: new Date().toISOString(),
        },
      ]);
    } catch (error) {
      setApiError(readError(error));
      setMessages((current) => [
        ...current,
        {
          id: makeId('msg'),
          chatId,
          role: 'assistant',
          text: 'Не удалось получить ответ от backend. Проверь, что сервисы доступны.',
          createdAt: new Date().toISOString(),
        },
      ]);
    } finally {
      setIsSending(false);
    }
  }

  function logout() {
    setProfileOpen(false);
    setMode('login');
    setToken('');
    setUser(null);
    setUserName('Гость');
    setChats([]);
    setMessages([]);
    setActiveChatId('');
    setApiError('');
  }

  return (
    <View style={styles.root}>
      <StatusBar style="dark" />
      <GeminiBackdrop />
      {renderScreen()}
      <ProfileSheet
        visible={profileOpen}
        userName={userName}
        onChangeName={setUserName}
        onClose={() => setProfileOpen(false)}
        onLogout={logout}
      />
    </View>
  );

  function renderScreen() {
    if (mode === 'login') {
      return (
        <AuthScreen
          onLogin={signIn}
          onRegister={() => setMode('register')}
          onForgot={() => setMode('forgot')}
          isLoading={isAuthLoading}
          apiError={apiError}
        />
      );
    }

    if (mode === 'register') {
      return (
        <RegisterScreen
          onBack={() => setMode('login')}
          onDone={register}
          isLoading={isAuthLoading}
          apiError={apiError}
        />
      );
    }

    if (mode === 'forgot') {
      return (
        <ForgotScreen
          onBack={() => setMode('login')}
          onCodeSent={(email) => {
            setEmailForReset(email);
            setMode('reset');
          }}
        />
      );
    }

    if (mode === 'reset') {
      return (
        <ResetScreen
          email={emailForReset}
          onBack={() => setMode('forgot')}
          onDone={() => setMode('login')}
        />
      );
    }

    if (mode === 'chats') {
      return (
        <ChatsScreen
          chats={chats}
          userName={userName}
          onBack={() => setMode('home')}
          onCreate={createChat}
          onOpen={openChat}
          onDelete={deleteChat}
          onLogout={logout}
        />
      );
    }

    return (
      <HomeScreen
        userName={userName}
        activeChat={activeChat}
        messages={chatMessages}
        isSending={isSending}
        apiError={apiError}
        onSend={sendMessage}
        onChats={() => setMode('chats')}
        onNewChat={() => createChat()}
        onOpenProfile={() => setProfileOpen(true)}
      />
    );
  }
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: palette.bg,
  },
});

function readError(error: unknown) {
  return error instanceof Error ? error.message : 'Неизвестная ошибка API';
}
