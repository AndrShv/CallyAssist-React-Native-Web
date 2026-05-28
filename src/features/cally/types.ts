export type AppMode = 'login' | 'register' | 'forgot' | 'reset' | 'home' | 'chats';

export type Chat = {
  id: string;
  title: string;
  status: string;
  updatedAt: string;
};

export type Message = {
  id: string;
  chatId: string;
  text: string;
  role: 'user' | 'assistant';
  createdAt: string;
};
