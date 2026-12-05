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

class Messages {
    client: DatabaseClient;

    createMessage(message: CreateChatMessage): Promise<ChatMessage>;
    uploadImage(message_id: string, file_Path: string): Promise<Asset>;
    getById(message_id: string): Promise<ChatMessage>;
}