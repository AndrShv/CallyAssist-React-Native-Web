import * as Haptics from 'expo-haptics';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { GeminiBackdrop } from '@/features/cally/components/GeminiBackdrop';
import { ProfileSheet } from '@/features/cally/components/ProfileSheet';
import { assistantReplies, initialChats, initialMessages } from '@/features/cally/mock-data';
import { AuthScreen } from '@/features/cally/screens/AuthScreen';
import { ChatsScreen } from '@/features/cally/screens/ChatsScreen';
import { ForgotScreen } from '@/features/cally/screens/ForgotScreen';
import { HomeScreen } from '@/features/cally/screens/HomeScreen';
import { RegisterScreen } from '@/features/cally/screens/RegisterScreen';
import { ResetScreen } from '@/features/cally/screens/ResetScreen';
import { palette } from '@/features/cally/theme';
import { AppMode, Chat, Message } from '@/features/cally/types';
import { makeId } from '@/features/cally/utils';

export default function CallyApp() {
  const [mode, setMode] = useState<AppMode>('login');
  const [userName, setUserName] = useState('Андрей');
  const [emailForReset, setEmailForReset] = useState('');
  const [chats, setChats] = useState<Chat[]>(initialChats);
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [activeChatId, setActiveChatId] = useState(initialChats[0].id);
  const [isSending, setIsSending] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const activeChat = chats.find((chat) => chat.id === activeChatId) ?? chats[0];
  const chatMessages = messages.filter((message) => message.chatId === activeChat?.id);

  function signIn(name = 'Андрей') {
    Haptics.selectionAsync();
    setUserName(name.trim() || 'Андрей');
    setMode('home');
  }

  function createChat(title?: string) {
    const chatTitle = title?.trim() || `Новый чат ${chats.length + 1}`;
    const chat: Chat = {
      id: makeId('chat'),
      title: chatTitle,
      status: 'ACTIVE',
      updatedAt: new Date().toISOString(),
    };

    setChats((current) => [chat, ...current]);
    setActiveChatId(chat.id);
    setMode('home');
    return chat.id;
  }

  function deleteChat(chatId: string) {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setChats((current) => {
      const next = current.filter((chat) => chat.id !== chatId);
      if (activeChatId === chatId) {
        setActiveChatId(next[0]?.id ?? '');
      }
      return next;
    });
    setMessages((current) => current.filter((message) => message.chatId !== chatId));
  }

  function sendMessage(text: string) {
    const trimmed = text.trim();
    if (!trimmed || isSending) return;

    const chatId = activeChat?.id ?? createChat('Новый чат');
    const createdAt = new Date().toISOString();

    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setIsSending(true);
    setMessages((current) => [
      ...current,
      { id: makeId('msg'), chatId, role: 'user', text: trimmed, createdAt },
    ]);
    setChats((current) =>
      current.map((chat) => (chat.id === chatId ? { ...chat, updatedAt: createdAt } : chat))
    );

    setTimeout(() => {
      const reply = assistantReplies[Math.floor(Math.random() * assistantReplies.length)];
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
      setIsSending(false);
    }, 850);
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
        onLogout={() => {
          setProfileOpen(false);
          setMode('login');
        }}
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
        />
      );
    }

    if (mode === 'register') {
      return <RegisterScreen onBack={() => setMode('login')} onDone={(name) => signIn(name)} />;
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
          onOpen={(chatId) => {
            setActiveChatId(chatId);
            setMode('home');
          }}
          onDelete={deleteChat}
          onLogout={() => setMode('login')}
        />
      );
    }

    return (
      <HomeScreen
        userName={userName}
        activeChat={activeChat}
        messages={chatMessages}
        isSending={isSending}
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
