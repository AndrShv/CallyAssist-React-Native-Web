import { Chat, Message, SubscriptionPlan, User } from '@/features/types';
import { makeId } from '@/features/utils';

const AUTH_BASE_URL = process.env.EXPO_PUBLIC_AUTH_URL ?? 'http://localhost:8081';
const CHAT_BASE_URL = process.env.EXPO_PUBLIC_CHAT_URL ?? 'http://localhost:8082';
const CALENDAR_BASE_URL = process.env.EXPO_PUBLIC_CALENDAR_URL ?? 'http://localhost:8083';
const AI_BASE_URL = process.env.EXPO_PUBLIC_AI_URL ?? 'http://localhost:8084';

type RequestOptions = {
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  token?: string;
  body?: unknown;
  headers?: Record<string, string>;
};

export type AuthSession = {
  token: string;
  user: User;
};

type ApiMessage = {
  id?: string;
  chatId?: string;
  message?: string;
  content?: string;
  text?: string;
  messageType?: string;
  createdAt?: string;
  timestamp?: string;
};

async function request<T>(baseUrl: string, path: string, options: RequestOptions = {}) {
  const headers: Record<string, string> = {
    Accept: 'application/json',
    ...options.headers,
  };

  if (options.body !== undefined) {
    headers['Content-Type'] = 'application/json';
  }

  if (options.token) {
    headers.Authorization = `Bearer ${options.token}`;
  }

  const response = await fetch(`${baseUrl}${path}`, {
    method: options.method ?? 'GET',
    headers,
    body: options.body === undefined ? undefined : JSON.stringify(options.body),
  });

  const text = await response.text();
  const data = text ? parseJson(text) : null;

  if (!response.ok) {
    throw new Error(readErrorMessage(data) ?? `Ошибка API ${response.status}`);
  }

  return data as T;
}

function parseJson(text: string) {
  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}

function readErrorMessage(data: unknown) {
  if (!data || typeof data !== 'object') return undefined;
  const record = data as Record<string, unknown>;
  return stringValue(record.message) ?? stringValue(record.error) ?? stringValue(record.details);
}

function stringValue(value: unknown) {
  return typeof value === 'string' && value.trim() ? value : undefined;
}

function nestedRecord(data: unknown, key: string) {
  if (!data || typeof data !== 'object') return undefined;
  const value = (data as Record<string, unknown>)[key];
  return value && typeof value === 'object' ? (value as Record<string, unknown>) : undefined;
}

function extractToken(data: unknown) {
  if (!data || typeof data !== 'object') return '';
  const record = data as Record<string, unknown>;
  return (
    stringValue(record.token) ??
    stringValue(record.accessToken) ??
    stringValue(record.jwt) ??
    stringValue(record.access_token) ??
    stringValue(nestedRecord(data, 'data')?.token) ??
    ''
  );
}

function normalizeUser(data: unknown, fallback: Partial<User> = {}): User {
  const record = data && typeof data === 'object' ? (data as Record<string, unknown>) : {};
  const nestedUser = nestedRecord(data, 'user') ?? nestedRecord(data, 'data') ?? {};
  const source = Object.keys(nestedUser).length ? nestedUser : record;

  const id = stringValue(source.id) ?? stringValue(source.userId) ?? fallback.id ?? '';
  const email = stringValue(source.email) ?? fallback.email ?? '';
  const username =
    stringValue(source.username) ??
    stringValue(source.name) ??
    fallback.username ??
    email.split('@')[0] ??
    'User';

  return {
    id,
    username,
    email,
    subscriptionPlan: readSubscriptionPlan(source.subscriptionPlan) ?? fallback.subscriptionPlan ?? 'FREE',
  };
}

function readSubscriptionPlan(value: unknown): SubscriptionPlan | undefined {
  return value === 'FREE' || value === 'PRO' || value === 'ENTERPRISE' ? value : undefined;
}

function normalizeChat(item: Record<string, unknown>): Chat {
  return {
    id: stringValue(item.id) ?? makeId('chat'),
    title: stringValue(item.title) ?? 'Новый чат',
    status: stringValue(item.circumstances) ?? stringValue(item.status) ?? 'ACTIVE',
    updatedAt: stringValue(item.updatedAt) ?? stringValue(item.createdAt) ?? new Date().toISOString(),
    subscriptionPlan: readSubscriptionPlan(item.subscriptionPlan),
    circumstances: item.circumstances === 'DELETED' ? 'DELETED' : 'ACTIVE',
    isArchived: Boolean(item.isArchived),
  };
}

function normalizeMessage(item: ApiMessage, fallbackChatId: string): Message {
  const type = item.messageType;

  return {
    id: item.id ?? makeId('msg'),
    chatId: item.chatId ?? fallbackChatId,
    text: item.message ?? item.content ?? item.text ?? '',
    role: type === 'ASSISTANT' || type === 'ERROR' ? 'assistant' : 'user',
    createdAt: item.createdAt ?? item.timestamp ?? new Date().toISOString(),
  };
}

function asArray<T>(data: unknown): T[] {
  if (Array.isArray(data)) return data as T[];
  if (!data || typeof data !== 'object') return [];
  const record = data as Record<string, unknown>;
  if (Array.isArray(record.content)) return record.content as T[];
  if (Array.isArray(record.data)) return record.data as T[];
  if (Array.isArray(record.items)) return record.items as T[];
  return [];
}

function extractAiText(data: unknown) {
  if (typeof data === 'string') return data;
  if (!data || typeof data !== 'object') return '';

  const record = data as Record<string, unknown>;
  return (
    stringValue(record.response) ??
    stringValue(record.message) ??
    stringValue(record.text) ??
    stringValue(record.content) ??
    stringValue(record.result) ??
    stringValue(nestedRecord(data, 'data')?.response) ??
    stringValue(nestedRecord(data, 'data')?.message) ??
    ''
  );
}

export const api = {
  async login(email: string, password: string): Promise<AuthSession> {
    const data = await request<unknown>(AUTH_BASE_URL, '/api/auth/login', {
      method: 'POST',
      body: { email, password },
    });
    console.log("AUTH_BASE_URL:", AUTH_BASE_URL);
    const token = extractToken(data);
    if (!token) throw new Error('Auth service не вернул JWT токен');

    let user = normalizeUser(data, { email });
    if (!user.id) {
      user = normalizeUser(await this.me(token), { email, username: user.username });
    }

    return { token, user };
  },

  async register(username: string, email: string, password: string): Promise<AuthSession> {
    const data = await request<unknown>(AUTH_BASE_URL, '/api/auth/register', {
      method: 'POST',
      body: { username, email, password },
    });
    console.log("AUTH_BASE_URL:", AUTH_BASE_URL);
    const token = extractToken(data);
    if (token) return { token, user: normalizeUser(data, { username, email }) };
    return this.login(email, password);
  },

  async me(token: string) {
    const data = await request<unknown>(AUTH_BASE_URL, '/api/auth/me', { token });
    return normalizeUser(data);
    console.log("AUTH_BASE_URL:", AUTH_BASE_URL);
  },

  async subscription(token: string, userId?: string) {
    const query = userId ? `?userId=${encodeURIComponent(userId)}` : '';
    return request<unknown>(AUTH_BASE_URL, `/api/auth/subscription${query}`, { token });
    console.log("AUTH_BASE_URL:", AUTH_BASE_URL);
  },


  async listChats(userId: string, token?: string) {
    const data = await request<unknown>(CHAT_BASE_URL, `/api/chat/user/${userId}/all`, { token });
    return asArray<Record<string, unknown>>(data).map(normalizeChat);
    console.log("CHAT_BASE_URL:", CHAT_BASE_URL);
  },

  async createChat(userId: string, title: string, subscriptionPlan: SubscriptionPlan, token?: string) {
    const data = await request<Record<string, unknown>>(CHAT_BASE_URL, '/api/chat', {
      method: 'POST',
      token,
      body: {
        title,
        userId,
        subscriptionPlan,
        circumstances: 'ACTIVE',
      },
    });
    console.log("CHAT_BASE_URL:", CHAT_BASE_URL);


    return normalizeChat(data);
  },

  async deleteChat(chatId: string, token?: string) {
    await request<unknown>(CHAT_BASE_URL, `/api/chat/${chatId}`, { method: 'DELETE', token });
    console.log("CHAT_BASE_URL:", CHAT_BASE_URL);
  },

  async listMessages(chatId: string, token?: string) {
    const data = await request<unknown>(CHAT_BASE_URL, `/api/chat-message/chat/${chatId}`, { token });
    return asArray<ApiMessage>(data)
      .map((item) => normalizeMessage(item, chatId))
      .filter((message) => message.text.trim());
    console.log("CHAT_BASE_URL:", CHAT_BASE_URL);

  },

  async sendChatMessage(
    chatId: string,
    userId: string,
    message: string,
    messageType: 'TEXT' | 'ASSISTANT' = 'TEXT',
    token?: string
  ) {
    return request<unknown>(CHAT_BASE_URL, '/api/chat-message/send', {
      method: 'POST',
      token,
      body: {
        chatId,
        message,
        userId,
        messageType,
        messageStatus: 'SENT',
        messageCircumstances: 'ACTIVE',
      },
    });
  },

  async processAi(message: string, userId: string) {
    const data = await request<unknown>(AI_BASE_URL, '/api/ai/process', {
      method: 'POST',
      body: { message, userId },
    });
    console.log("AI_BASE_URL:", AI_BASE_URL);


    return extractAiText(data) || 'AI service обработал запрос, но не вернул текст ответа.';
  },

  async listMyEvents(token: string) {
    return request<unknown>(CALENDAR_BASE_URL, '/api/events/me', { token });
    console.log("CALENDAR_BASE_URL:", CALENDAR_BASE_URL);

  },

};
