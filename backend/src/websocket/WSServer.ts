import { IncomingMessage } from "http";
import { WebSocketServer } from "ws";
import WebSocketClient from "../libs/utils/WebSocketClient.js";
import jwt from 'jsonwebtoken';
import WSChat from "./WSChat.js";
import { WSClient, type WSPayload } from "./WSClient.js";
import { messagesRepository } from "../repository.js";
import { env } from "../env.js";

type ChatId = string;

export class WSServer extends WebSocketServer {
    online_chats: Map<ChatId, WSChat> = new Map();

    handleConnection = (socket: WebSocketClient, request: IncomingMessage): void => {
        const url = new URL("ws://" + request.headers.host + request.url);
        const accessTokenURIEncoded = url.searchParams.get('access_token');
        if (!accessTokenURIEncoded) {
            console.log('Unauthorized no access_token passed');
            socket.close();
            return;
        }

        const accessToken = decodeURI(accessTokenURIEncoded);

        jwt.verify(accessToken, env.JWT_KEY, { algorithms: ['HS256'] }, (error, data) => {
            const userSession: UserSession = data as UserSession;
            if (error) {
                console.log('JWT verify error:', error);
                socket.close();
                return;
            }

            const chatId = url.searchParams.get('chat_id');
            if (!chatId) {
                console.log('Missing chat_id');
                socket.close();
                return;
            }

            let chat = this.online_chats.get(chatId);
            if (chat == undefined) {
                const wsChat = new WSChat(chatId);
                this.online_chats.set(chatId, wsChat);
                chat = wsChat;
            }

            const client: WSClient = new WSClient(socket, chat, userSession.user_id!);
            chat.new_connection(client);

            socket.on('message', async (data: Buffer): Promise<void> => {
                let parsedData: WSPayload = JSON.parse(data.toString());
                console.log({ message: parsedData.data });
                if (parsedData.target == "chat") {
                    if (parsedData.action == "sendMessage") {
                        let { chat: _chat, message_content, message_type } = parsedData.data as Message;
                        if (message_type == "image") {
                            chat.broadcast(client, parsedData);
                            return;
                        }

                        let message_doc: Message = { chat: { _type: "reference", _ref: (_chat as Chat)._id! }, message_content, message_type, user: { _type: "reference", _ref: userSession.user_id! } };
                        let message: Message = await messagesRepository.createMessage(message_doc);
                        let data = {
                            chat: { _id: (message.chat as Chat)._id },
                            user: { _type: "reference" as const, _ref: userSession.user_id! },
                            message_content: message.message_content,
                            message_type: message.message_type,
                        };
                        chat.broadcast(client, { action: 'sendMessage', target: 'chat', data });
                    }
                }
            });

            socket.on('close', () => { chat.close_connection(client); });
        });
    }
}
