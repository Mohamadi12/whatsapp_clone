import type { Conversation, CreateConversationRequest } from '../types';
import { api } from './api';


export const conversationService = {
  // Créer une conversation
  createConversation: async (data: CreateConversationRequest): Promise<Conversation> => {
    const response = await api.post('/conversations', data);
    return response.data;
  },

  // Récupérer les conversations d'un utilisateur
  getUserConversations: async (userId: string): Promise<Conversation[]> => {
    const response = await api.get(`/conversations/user/${userId}`);
    return response.data;
  },

  // Récupérer une conversation par ID
  getConversation: async (conversationId: string): Promise<Conversation> => {
    const response = await api.get(`/conversations/${conversationId}`);
    return response.data;
  },
};