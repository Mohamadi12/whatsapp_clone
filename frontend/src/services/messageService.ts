import type { Message, SendMessageRequest } from '../types';
import { api } from './api';

export const messageService = {
  // Envoyer un message
  sendMessage: async (data: SendMessageRequest): Promise<Message> => {
    const formData = new FormData();
    
    formData.append('conversationId', data.conversationId);
    formData.append('authorId', data.authorId);
    
    if (data.content) {
      formData.append('content', data.content);
    }
    
    if (data.file) {
      formData.append('file', data.file);
    }

    const response = await api.post('/messages', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    
    return response.data;
  },

  // Récupérer les messages d'une conversation
  getConversationMessages: async (
    conversationId: string, 
    cursor?: string
  ): Promise<Message[]> => {
    const params = cursor ? { cursor } : {};
    const response = await api.get(`/messages/${conversationId}`, { params });
    return response.data;
  },
};