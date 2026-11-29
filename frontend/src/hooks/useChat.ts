import { useContext, useEffect, useRef, useState } from "react";
import * as ChatsRest from "../rest_api/ChatsRest";
import { RealtimeConnectionContext } from "../contexts/RealtimeConnectionContext";
import moment from "moment";
import UserContext from "../contexts/UserContext";
import { uploadAsset } from "../rest_api/AssetRest";

const initChat: Chat = {
    _id: '',
    theme: '',
    bio: 'Welcome to the chat',
    messages: [],
    target: {
        _id: '',
        name: '',
    },
};

export default function useChat(chat_id: string) {
    const topic = `chat/${chat_id}`;

    const { user } = useContext(UserContext);
    const { subscribe, publish } = useContext(RealtimeConnectionContext);
    const [chat, setChat] = useState<Chat>(initChat);
    const offsetRef = useRef(0);

    useEffect(() => {
        if (!chat_id) {
            return;
        }

        const cleanupCallback = subscribe(topic, (data: any) => {
            addMessage(data);
        });

        offsetRef.current = 0;
        ChatsRest.getChatById(chat_id, offsetRef.current).then(response => {
            if (response.status == "success") {
                offsetRef.current += 20;
                const chat = response.data;
                setChat({
                    ...chat,
                    messages: chat.messages?.reverse(),
                });
            }
        });

        return () => {
            cleanupCallback();
        }
    }, [chat_id]);

    const loadMore = async () => {
        const response = await ChatsRest.getChatById(chat_id, offsetRef.current);
        if (response.status == "success") {
            offsetRef.current += 20;
            const chat = response.data;
            setChat(state => ({
                ...chat,
                messages: [...chat.messages!.reverse(), ...state.messages!],
            }));
        }
    }

    const addMessage = (message: ChatMessage) => {
        setChat(state => {
            return {
                ...state,
                messages: [
                    ...state.messages!,
                    {
                        ...message,
                        user: message.user,
                        _createdAt: (new Date()).toLocaleString("en-us")
                    }
                ]
            };
        });
    }

    const uploadChatImage = async (file: File, onUploadProgress: (percent: number) => void): Promise<Asset | undefined> => {
        const result = await uploadAsset(file, onUploadProgress);
        return result.data;
    }

    const sendMessage = async (message: CreateChatMessage) => {
        addMessage({
            _id: crypto.randomUUID(),
            user: user,
            chat_id: chat_id,
            message_content: message.message_content,
            message_image: message.message_image,
            message_type: message.message_type,
            _createdAt: moment().toISOString(),
        });
        publish(topic, message);
    }

    return { chat, setChat, uploadChatImage, sendMessage, loadMore };
}
