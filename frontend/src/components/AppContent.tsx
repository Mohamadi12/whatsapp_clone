import React, { useState } from 'react';
import { ConversationList } from './Conversations/ConversationList';
import { MessageList } from './Chat/MessageList';
import { MessageInput } from './Chat/MessageInput';
import { useConversations } from '../hooks/useConversations';
import { useMessages, useSendMessage } from '../hooks/useMessages';
import { Users, MessageSquare } from 'lucide-react';
import type { Conversation, SendMessageRequest } from '../types';

// ID utilisateur temporaire - à remplacer par ton système d'authentification
const CURRENT_USER_ID = '1';

const AppContent: React.FC = () => {
  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(null);

  // Chargement des conversations
  const { data: conversations, isLoading: conversationsLoading } = useConversations(CURRENT_USER_ID);
  
  // Chargement des messages
  const { data: messages, isLoading: messagesLoading } = useMessages(
    selectedConversation?.id || ''
  );

  // Mutations
  const sendMessageMutation = useSendMessage();

  const handleSendMessage = async (content: string, file?: File) => {
    if (!selectedConversation) return;

    const messageData: SendMessageRequest = {
      conversationId: selectedConversation.id,
      authorId: CURRENT_USER_ID,
      content: content || undefined,
      file,
    };

    try {
      await sendMessageMutation.mutateAsync(messageData);
    } catch (error) {
      console.error('Erreur lors de l\'envoi du message:', error);
      alert('Erreur lors de l\'envoi du message');
    }
  };

  const handleSelectConversation = (conversation: Conversation) => {
    setSelectedConversation(conversation);
  };

  return (
    <div className="h-screen bg-gray-100 flex">
      {/* Sidebar des conversations */}
      <ConversationList
        conversations={conversations || []}
        currentConversationId={selectedConversation?.id}
        onSelectConversation={handleSelectConversation}
        currentUserId={CURRENT_USER_ID}
        loading={conversationsLoading}
      />

      {/* Zone de chat principale */}
      <div className="flex-1 flex flex-col bg-white">
        {selectedConversation ? (
          <>
            {/* En-tête de la conversation */}
            <div className="border-b border-gray-200 p-4 bg-white">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  {selectedConversation.type === 'GROUP' ? (
                    <Users size={20} className="text-blue-600" />
                  ) : (
                    <MessageSquare size={20} className="text-blue-600" />
                  )}
                </div>
                <div>
                  <h2 className="font-semibold text-gray-900">
                    {selectedConversation.title || 
                      selectedConversation.users
                        .filter(user => user.user.id !== CURRENT_USER_ID)
                        .map(user => user.user.name || user.user.email)
                        .join(', ')}
                  </h2>
                  <p className="text-sm text-gray-500">
                    {selectedConversation.users.length} participant
                    {selectedConversation.users.length > 1 ? 's' : ''}
                  </p>
                </div>
              </div>
            </div>

            {/* Liste des messages */}
            <MessageList
              messages={messages || []}
              currentUserId={CURRENT_USER_ID}
              loading={messagesLoading}
            />

            {/* Input d'envoi de message */}
            <MessageInput
              onSendMessage={handleSendMessage}
              disabled={sendMessageMutation.isPending} 
            />
          </>
        ) : (
          // État vide - aucune conversation sélectionnée
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <MessageSquare size={64} className="mx-auto text-gray-400 mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                Bienvenue dans le Chat
              </h3>
              <p className="text-gray-500 max-w-sm">
                Sélectionnez une conversation pour commencer à discuter ou créez-en une nouvelle.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AppContent;