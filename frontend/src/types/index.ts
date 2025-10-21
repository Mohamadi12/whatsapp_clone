export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  createdAt: string;
}

export interface Conversation {
  id: string;
  title?: string;
  type: 'PRIVATE' | 'GROUP';
  users: ConversationUser[];
  messages: Message[];
  createdAt: string;
  updatedAt: string;
}

export interface ConversationUser {
  id: string;
  user: User;
  joinedAt: string;
  lastReadAt: string;
}

export interface Message {
  id: string;
  content?: string;
  type: 'TEXT' | 'IMAGE' | 'AUDIO' | 'VIDEO' | 'FILE' | 'SYSTEM';
  fileUrl?: string;
  fileName?: string;
  fileSize?: number;
  mimeType?: string;
  author: User;
  conversationId: string;
  createdAt: string;
  updatedAt: string;
}

export interface SendMessageRequest {
  conversationId: string;
  authorId: string;
  content?: string;
  file?: File;
}

export interface CreateConversationRequest {
  userIds: string[];
  title?: string;
}