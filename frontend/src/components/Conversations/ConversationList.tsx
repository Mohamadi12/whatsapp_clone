import { format } from 'date-fns';
import { fr } from 'date-fns/locale';
import { Users, User } from 'lucide-react';
import type { Conversation } from '../../types';

interface ConversationListProps {
  conversations: Conversation[];
  currentConversationId?: string;
  onSelectConversation: (conversation: Conversation) => void;
  currentUserId: string;
  loading?: boolean;
}

export const ConversationList: React.FC<ConversationListProps> = ({
  conversations,
  currentConversationId,
  onSelectConversation,
  currentUserId,
  loading = false
}) => {
  const getConversationTitle = (conversation: Conversation): string => {
    if (conversation.title) return conversation.title;
    
    const otherUsers = conversation.users
      .filter(user => user.user.id !== currentUserId)
      .map(user => user.user.name || user.user.email);
    
    return otherUsers.join(', ') || 'Conversation';
  };

  const getLastMessage = (conversation: Conversation) => {
    return conversation.messages[0];
  };

  if (loading) {
    return (
      <div className="w-80 bg-white border-r border-gray-200 p-4">
        <div className="text-gray-500">Chargement des conversations...</div>
      </div>
    );
  }

  return (
    <div className="w-80 bg-white border-r border-gray-200 flex flex-col">
      {/* En-tête */}
      <div className="p-4 border-b border-gray-200">
        <h2 className="text-xl font-semibold text-gray-800">Conversations</h2>
      </div>

      {/* Liste */}
      <div className="flex-1 overflow-y-auto">
        {conversations.map((conversation) => {
          const lastMessage = getLastMessage(conversation);
          const isSelected = conversation.id === currentConversationId;

          return (
            <div
              key={conversation.id}
              className={`p-4 border-b border-gray-100 cursor-pointer transition-colors ${
                isSelected 
                  ? 'bg-blue-50 border-blue-200' 
                  : 'hover:bg-gray-50'
              }`}
              onClick={() => onSelectConversation(conversation)}
            >
              <div className="flex items-start space-x-3">
                {/* Icône */}
                <div className="flex-shrink-0 w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  {conversation.type === 'GROUP' ? (
                    <Users size={20} className="text-blue-600" />
                  ) : (
                    <User size={20} className="text-blue-600" />
                  )}
                </div>

                {/* Contenu */}
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start">
                    <h3 className="font-medium text-gray-900 truncate">
                      {getConversationTitle(conversation)}
                    </h3>
                    {lastMessage && (
                      <span className="text-xs text-gray-500 flex-shrink-0 ml-2">
                        {format(new Date(lastMessage.createdAt), 'HH:mm', { locale: fr })}
                      </span>
                    )}
                  </div>

                  {lastMessage && (
                    <p className="text-sm text-gray-600 truncate mt-1">
                      {lastMessage.author.id === currentUserId && 'Vous: '}
                      {lastMessage.content || '📎 Fichier'}
                    </p>
                  )}

                  {/* Info participants */}
                  <p className="text-xs text-gray-500 mt-1">
                    {conversation.users.length} participant
                    {conversation.users.length > 1 ? 's' : ''}
                  </p>
                </div>
              </div>
            </div>
          );
        })}

        {conversations.length === 0 && (
          <div className="p-4 text-center text-gray-500">
            Aucune conversation
          </div>
        )}
      </div>
    </div>
  );
};