import { basename } from "path";
import { readFileSync } from "fs";
import { MESSAGE_PROPS } from "../database/props.js";
import type { CreateChatMessage } from "../../zod-schemas/create-message.js";

export default class MessagesRepository implements Messages {
    client: DatabaseClient;
    constructor(client: DatabaseClient) {
        this.client = client;
    }

    async createMessage(message: CreateChatMessage): Promise<ChatMessage> {
        return await this.client.add("message", {
            chat: { _type: "reference", _ref: message.chat_id },
            user: { _type: "reference", _ref: message.user_id },
            message_content: message.message_content,
            message_image: {
                _type: 'image',
                asset: {
                    _type: "reference",
                    _ref: message.message_image?._id,
                }
            },
            message_type: message.message_type,
        });
    }

    async uploadImage(message_id: string, file_Path: string): Promise<Asset> {
        let fileName = basename(file_Path);
        let data = readFileSync(file_Path);
        return await this.client.uploadAsset(data, fileName, message_id, 'message_image');
    }

    async getById(message_id: string): Promise<ChatMessage> {
        return await this.client.get<{ message_id: string }, ChatMessage>(`*[_type=='message' && _id==$message_id]${MESSAGE_PROPS}[0]`, { message_id });
    }
}