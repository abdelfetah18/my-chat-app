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

class Messages {
    client: DatabaseClient;

    createMessage(message: Message): Promise<Message>;
    uploadImage(message_id: string, file_Path: string): Promise<Asset>;
    getById(message_id: string): Promise<Message>;
}