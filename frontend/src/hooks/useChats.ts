import { useEffect, useState } from "react";
import * as ChatsRest from "../rest_api/ChatsRest";

export default function useChats() {
    const [chats, setChats] = useState<Chat[]>([]);

    useEffect(() => {
        ChatsRest.getRecentChats().then(response => {
            if (response.status == "success") {
                setChats(response.data);
            }
        });
    }, []);

    const search = async (query: string): Promise<void> => {
        let response = await ChatsRest.searchChats(query);
        if (response.status == "success") {
            setChats(response.data);
        }
    }

    return { chats, setChats, search };
}