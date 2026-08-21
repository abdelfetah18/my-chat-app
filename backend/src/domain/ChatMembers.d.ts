interface ChatMember implements SanityDocument {
    _id?: string;
    chat: Chat | RefDocument;
    user: User | RefDocument;
}

class ChatMembers {
    client: DatabaseClient;

    async addChatMember(chat_id: string,user_id: string) : Promise<ChatMember>;
    async deleteMembers(chat_id: string) : Promise<void>;
    async removeChatMember(chat_id: string,user_id: string) : Promise<void>;
}