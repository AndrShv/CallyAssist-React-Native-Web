import { Chat, Message } from './types';

export const initialChats: Chat[] = [
  {
    id: 'chat-1',
    title: 'План на сегодня',
    status: 'ACTIVE',
    updatedAt: new Date().toISOString(),
  },
];

export const initialMessages: Message[] = [
  {
    id: 'm-1',
    chatId: 'chat-1',
    role: 'assistant',
    text: 'Привет! Я Cally. Могу помочь составить план, напомнить о встречах или разобрать задачу.',
    createdAt: new Date().toISOString(),
  },
];

export const assistantReplies = [
  'Поняла. Давай разобьём это на короткие шаги и начнём с самого важного.',
  'Хорошая задача. Я бы сначала уточнила цель, затем составила список действий на 15 минут.',
  'Могу помочь оформить это как план, сообщение или напоминание.',
  'Записала контекст. Что должно быть готово в результате?',
];
