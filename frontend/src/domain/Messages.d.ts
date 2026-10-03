type MessageType = "text" | "image";
interface Message {
    _id?: string;
    chat: Chat | RefDocument;
    user: User | RefDocument;
    message_content: string;
    message_type: MessageType;
    message_image?: Asset;
    _createdAt?: string;
}