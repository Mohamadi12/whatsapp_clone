import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { messageService } from '../services/messageService';
import type { SendMessageRequest, Message } from '../types';

export const useMessages = (conversationId: string) => {
  return useQuery({
    queryKey: ['messages', conversationId],
    queryFn: () => messageService.getConversationMessages(conversationId),
    enabled: !!conversationId,
    refetchInterval: 3000, // Polling toutes les 3 secondes
  });
};

export const useSendMessage = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: SendMessageRequest) => messageService.sendMessage(data),
    onSuccess: (data: Message, variables: SendMessageRequest) => {
      queryClient.invalidateQueries({ 
        queryKey: ['messages', variables.conversationId] 
      });
    },
  });
};