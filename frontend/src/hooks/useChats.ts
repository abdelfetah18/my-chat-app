import { useCallback, useEffect, useRef, useState } from "react";
import * as ChatsRest from "../rest_api/ChatsRest";

export default function useChats() {
    const [chats, setChats] = useState<Chat[]>([]);
    const requestId = useRef(0);

    const reload = useCallback(async (): Promise<void> => {
        const currentRequest = ++requestId.current;
        const response = await ChatsRest.getRecentChats();
        if (currentRequest === requestId.current && response.status == "success") {
            setChats(response.data);
        }
    }, []);

    const search = useCallback(async (query: string): Promise<void> => {
        const currentRequest = ++requestId.current;
        if (!query.trim()) {
            const response = await ChatsRest.getRecentChats();
            if (currentRequest === requestId.current && response.status == "success") setChats(response.data);
            return;
        }
        let response = await ChatsRest.searchChats(query);
        if (currentRequest === requestId.current && response.status == "success") {
            setChats(response.data);
        }
    }, []);

    useEffect(() => { void reload(); }, [reload]);

    return { chats, setChats, search, reload };
}
