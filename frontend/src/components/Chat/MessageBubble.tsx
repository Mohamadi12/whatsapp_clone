import { format } from "date-fns";
import { fr } from "date-fns/locale";
import { Download, File } from "lucide-react";
import type { Message } from "../../types";

interface MessageBubbleProps {
  message: Message;
  isOwn: boolean;
}

export const MessageBubble: React.FC<MessageBubbleProps> = ({
  message,
  isOwn,
}) => {
  const renderFileContent = () => {
    if (!message.fileUrl) return null;

    const isImage = message.type === "IMAGE";
    const isAudio = message.type === "AUDIO";
    const isFile = message.type === "FILE";

    if (isImage) {
      return (
        <div className="mt-2">
          <img
            src={`http://localhost:3000${message.fileUrl}`}
            alt={message.fileName || "Image"}
            className="max-w-xs rounded-lg cursor-pointer hover:opacity-90"
            onClick={() =>
              window.open(`http://localhost:3000${message.fileUrl}`, "_blank")
            }
          />
        </div>
      );
    }

    if (isAudio) {
      return (
        <div className="mt-2 flex items-center space-x-2">
          <audio controls className="max-w-xs">
            <source
              src={`http://localhost:3000${message.fileUrl}`}
              type={message.mimeType}
            />
            Votre navigateur ne supporte pas l'audio.
          </audio>
          <Download
            size={16}
            className="cursor-pointer text-gray-600 hover:text-gray-800"
            onClick={() =>
              window.open(`http://localhost:3000${message.fileUrl}`, "_blank")
            }
          />
        </div>
      );
    }

    if (isFile) {
      return (
        <div className="mt-2 flex items-center space-x-2 p-2 bg-gray-100 rounded-lg">
          <File size={20} className="text-gray-600" />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate">{message.fileName}</p>
            <p className="text-xs text-gray-500">
              {message.fileSize
                ? `${(message.fileSize / 1024 / 1024).toFixed(2)} MB`
                : "Taille inconnue"}
            </p>
          </div>
          <Download
            size={16}
            className="cursor-pointer text-gray-600 hover:text-gray-800"
            onClick={() =>
              window.open(`http://localhost:3000${message.fileUrl}`, "_blank")
            }
          />
        </div>
      );
    }

    return null;
  };

  return (
    <div className={`flex ${isOwn ? "justify-end" : "justify-start"} mb-4`}>
      <div
        className={`max-w-xs lg:max-w-md px-4 py-2 rounded-2xl ${
          isOwn
            ? "bg-blue-600 text-white rounded-br-none"
            : "bg-gray-200 text-gray-900 rounded-bl-none"
        }`}
      >
        {/* En-tête du message */}
        {!isOwn && (
          <p className="text-xs font-medium mb-1 opacity-80">
            {message.author.name}
          </p>
        )}

        {/* Contenu texte */}
        {message.content && (
          <p className="text-sm whitespace-pre-wrap">{message.content}</p>
        )}

        {/* Fichier */}
        {renderFileContent()}

        {/* Horodatage */}
        <p
          className={`text-xs mt-1 ${
            isOwn ? "text-blue-100" : "text-gray-500"
          }`}
        >
          {format(new Date(message.createdAt), "HH:mm", { locale: fr })}
        </p>
      </div>
    </div>
  );
};
