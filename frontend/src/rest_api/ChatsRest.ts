import axios from "axios";

interface ChatsRestResponse<T> {
    status: string;
    data: T;
};

export async function getRecentChats(): Promise<ChatsRestResponse<Chat[]>> {
    return await axios.get("/api/v1/chat/recent");
}

export async function searchChats(query: string): Promise<ChatsRestResponse<Chat[]>> {
    return await axios.get(`/api/v1/chat/search?q=${encodeURIComponent(query)}`);
}

export async function getChatById(chat_id: string, offset: number): Promise<ChatsRestResponse<Chat>> {
    return await axios.get(`/api/v1/chat/${chat_id}?offset=${offset}`);
}
