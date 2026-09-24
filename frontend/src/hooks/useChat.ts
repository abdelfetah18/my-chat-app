import { useContext, useEffect, useRef, useState } from "react";
import UserSessionContext from "../contexts/UserSessionContext";
import * as ChatsRest from "../rest_api/ChatsRest";
import * as MessagesRest from "../rest_api/MessagesRest";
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
    const userSession = useContext(UserSessionContext);
    const { user } = useContext(UserContext);
    const [chat, setChat] = useState<Chat>(initChat);
    const ws = useRef<WebSocket | null>(null);

    useEffect(() => {
        if (chat_id) {
            ws.current = new WebSocket((import.meta.env.MODE != 'development' ? 'wss://my-chat-app.onrender.com' : 'ws://' + location.host.replace('3000', '4000')) + '/ws?chat_id=' + chat_id + '&access_token=' + userSession.access_token);
            ws.current.addEventListener("message", (ev: MessageEvent) => {
                let payload: WSPayload = JSON.parse(ev.data);
                addMessage(payload.data);
            });
        }

        ChatsRest.getChatById(chat_id, 0).then(response => {
            if (response.status == "success") {
                setChat(response.data);
            }
        })
    }, [chat_id]);

    const addMessage = (message: Message) => {
        setChat(state => {
            return {
                ...state,
                messages: [
                    ...state.messages!,
                    {
                        ...message,
                        user,
                        _createdAt: (new Date()).toLocaleString("en-us")
                    }
                ]
            };
        });
    }

    const sendImage = async (image: File): Promise<Message> => {
        let response = await MessagesRest.sendImage(chat_id, image);
        if (response.status == "success") {
            return response.data;
        }
        throw new Error("sendImage failed")
    }

    const sendMessage = async (message: Message) => {
        addMessage(message);
        ws.current?.send(JSON.stringify({ target: "chat", action: "sendMessage", data: message } as WSPayload));
    }

    return { chat, setChat, sendImage, sendMessage };
}