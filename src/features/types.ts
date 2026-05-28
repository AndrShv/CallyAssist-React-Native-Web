export type AppMode = 'login' | 'register' | 'forgot' | 'reset' | 'home' | 'chats';

export type User = {
  id: string;
  username: string;
  email: string;
  subscriptionPlan: SubscriptionPlan;
};

export type SubscriptionPlan = 'FREE' | 'PRO' | 'ENTERPRISE';

export type Chat = {
  id: string;
  title: string;
  status: string;
  updatedAt: string;
  subscriptionPlan?: SubscriptionPlan;
  circumstances?: 'ACTIVE' | 'DELETED';
  isArchived?: boolean;
};

export type Message = {
  id: string;
  chatId: string;
  text: string;
  role: 'user' | 'assistant';
  createdAt: string;
};
