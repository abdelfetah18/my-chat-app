export default class ChatMembersRepository implements ChatMembers {
    client : DatabaseClient;
    constructor(client : DatabaseClient){
        this.client = client;
    }

    async addChatMember(chat_id: string,user_id: string) : Promise<ChatMember> {
        // A deterministic Sanity ID makes repeated or concurrent joins idempotent.
        const existing = await this.client.get<{ chat_id: string; user_id: string }, ChatMember>(
            `*[_type=="chat_member" && chat._ref==$chat_id && user._ref==$user_id][0]`,
            { chat_id, user_id },
        );
        if (existing) return existing;

        const id = `chat_member-${chat_id}-${user_id}`;
        return await this.client.createIfNotExists<ChatMember>("chat_member", id, {
            chat: { _type: "reference", _ref: chat_id },
            user: { _type: "reference", _ref: user_id },
        });
    }

    async deleteMembers(chat_id: string): Promise<void> {
        await this.client.deleteByQuery<{ chat_id: string }>("*[_type=='chat_member' && chat._ref==$chat_id]",{ chat_id });
    }

    async removeChatMember(chat_id: string, user_id: string): Promise<void> {
        await this.client.deleteByQuery<{ chat_id: string; user_id: string; }>("*[_type=='chat_member' && chat._ref == $chat_id && user._ref == $user_id]",{ chat_id, user_id });
    }
}
