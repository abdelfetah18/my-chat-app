type ChatMessageType = "text" | "image";

interface ChatMessage {
    _id: string;
    user: User;
    chat_id: string;
    message_content: string;
    message_type: ChatMessageType;
    message_image?: Asset;
    _createdAt: string;
}

interface CreateChatMessage {
    chat_id: string;
    user_id: string;
    message_content: string;
    message_image?: Asset;
    message_type: ChatMessageType;
}