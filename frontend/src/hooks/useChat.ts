import { useContext, useEffect, useState } from "react";
import * as ChatsRest from "../rest_api/ChatsRest";
import * as MessagesRest from "../rest_api/MessagesRest";
import { RealtimeConnectionContext } from "../contexts/RealtimeConnectionContext";
import moment from "moment";
import UserContext from "../contexts/UserContext";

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

    useEffect(() => {
        if (!chat_id) {
            return;
        }

        const cleanupCallback = subscribe(topic, (data: any) => {
            addMessage(data);
        });

        ChatsRest.getChatById(chat_id, 0).then(response => {
            if (response.status == "success") {
                setChat(response.data);
            }
        });

        return () => {
            cleanupCallback();
        }
    }, [chat_id]);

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

    const sendImage = async (image: File): Promise<CreateChatMessage> => {
        let response = await MessagesRest.sendImage(chat_id, image);
        if (response.status == "success") {
            return response.data;
        }
        throw new Error("sendImage failed")
    }

    const sendMessage = async (message: CreateChatMessage) => {
        addMessage({
            _id: crypto.randomUUID(),
            user: user,
            chat_id: chat_id,
            message_content: message.message_content,
            message_type: message.message_type,
            _createdAt: moment().toISOString(),
        });
        publish(topic, message);
    }

    return { chat, setChat, sendImage, sendMessage };
}
