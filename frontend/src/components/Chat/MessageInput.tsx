import React, { useState, useRef } from 'react';
import { Button } from '../UI/Button';
import { Send, Paperclip} from 'lucide-react';

interface MessageInputProps {
  onSendMessage: (content: string, file?: File) => void;
  disabled?: boolean;
}

export const MessageInput: React.FC<MessageInputProps> = ({ 
  onSendMessage, 
  disabled = false 
}) => {
  const [message, setMessage] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if ((message.trim() || selectedFile) && !disabled) {
      onSendMessage(message.trim(), selectedFile || undefined);
      setMessage('');
      setSelectedFile(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <div className="border-t bg-white p-4">
      {/* Fichier sélectionné */}
      {selectedFile && (
        <div className="mb-2 flex items-center justify-between bg-blue-50 p-2 rounded-lg">
          <span className="text-sm text-blue-700 truncate flex-1">
            📎 {selectedFile.name}
          </span>
          <button
            onClick={() => setSelectedFile(null)}
            className="text-blue-700 hover:text-blue-900 ml-2"
          >
            ✕
          </button>
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex space-x-2">
        {/* Bouton fichier */}
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileSelect}
          className="hidden"
          accept="image/*,audio/*,video/*,.pdf,.doc,.docx"
        />
        
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => fileInputRef.current?.click()}
          disabled={disabled}
        >
          <Paperclip size={18} />
        </Button>

        {/* Zone de texte */}
        <div className="flex-1">
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Tapez votre message..."
            className="w-full px-3 py-2 border border-gray-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            rows={1}
            disabled={disabled}
            style={{ minHeight: '40px', maxHeight: '120px' }}
          />
        </div>

        {/* Bouton envoi */}
        <Button
          type="submit"
          disabled={(!message.trim() && !selectedFile) || disabled}
        >
          <Send size={18} />
        </Button>
      </form>
    </div>
  );
};