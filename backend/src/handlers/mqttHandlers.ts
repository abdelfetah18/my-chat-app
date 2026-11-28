import type { AedesPublishPacket, AuthenticateError, Client, PublishPacket, Subscription } from "aedes";
import { chatsRepository, messagesRepository, usersRepository } from "../repository.js";
import { verifyToken } from "../libs/utils/auth.js";
import { createChatMessageSchema } from "../zod-schemas/create-message.js";

export async function authenticateHandler(
    client: Client,
    username: Readonly<string | undefined>,
    password: Readonly<Buffer | undefined>,
    done: (error: AuthenticateError | null, success: boolean | null) => void
): Promise<void> {
    if (!username || !password) {
        done({
            name: "Unauthenticated",
            message: "Unauthenticated",
            returnCode: 4
        }, false);
        return;
    }

    const accessToken = password.toString().slice("Bearer ".length);
    const payload = verifyToken(accessToken);
    if (!payload) {
        console.error("authenticateHandler: Unauthenticated");
        done({
            name: "Unauthenticated",
            message: "Unauthenticated",
            returnCode: 4
        }, false);
        return;
    }

    client.userSession = payload as UserSession;
    done(null, true);
}

export async function authorizePublishHandler(
    client: Client | null,
    packet: PublishPacket,
    callback: (error?: Error | null) => void
): Promise<void> {
    const userSession = client?.userSession;
    if (!userSession) {
        console.error("authorizePublishHandler: [Error] Unauthorized");
        callback(new Error("Unauthorized"));
        return;
    }

    if (packet.topic.startsWith("chat/")) {
        const chatId = packet.topic.slice(5);

        const chat = await chatsRepository.getById(chatId, 0, client.userSession.user_id!);
        if (!chat) {
            console.error("authorizeSubscribeHandler: [Error] The requested chat does not exist or you are not authorized to access it.");
            callback(new Error("The requested chat does not exist or you are not authorized to access it."));
            return;
        }

        const message = JSON.parse(packet.payload.toString());
        const result = createChatMessageSchema.safeParse(message);
        if (!result.success) {
            callback(result.error);
            return;
        }

        const createMessage = result.data;
        if (createMessage.message_type == "image") {
            return;
        }

        const chatMessage = await messagesRepository.createMessage(createMessage);
        // FIXME: Remove this after refactoring userSession property.
        const user = await usersRepository.getUser(client.userSession.user_id!);

        packet.payload = Buffer.from(JSON.stringify({
            _id: chatMessage._id,
            chat_id: createMessage.chat_id,
            user: user,
            message_content: chatMessage.message_content,
            message_type: chatMessage.message_type,
            message_image: chatMessage.message_image,
            _createdAt: chatMessage._createdAt,
        }));
    }

    callback(null);
}

export async function authorizeSubscribeHandler(
    client: Client,
    subscription: Subscription,
    callback: (error: Error | null, subscription?: Subscription | null) => void
): Promise<void> {
    const userSession = client?.userSession;
    if (!userSession) {
        console.error("authorizePublishHandler: [Error] Unauthorized");
        callback(new Error("Unauthorized"), subscription);
        return;
    }

    if (subscription.topic.startsWith("chat/")) {
        const chatId = subscription.topic.slice(5);

        const chat = await chatsRepository.getById(chatId, 0, client.userSession.user_id!);
        if (!chat) {
            console.error("authorizeSubscribeHandler: [Error] The requested chat does not exist or you are not authorized to access it.");
            callback(new Error("The requested chat does not exist or you are not authorized to access it."), subscription);
            return;
        }
    }

    callback(null, subscription);
}

export function authorizeForwardHandler(
    client: Client,
    packet: AedesPublishPacket
): AedesPublishPacket | null | void {
    if (packet.topic.startsWith("chat/")) {
        const message: ChatMessage = JSON.parse(packet.payload.toString());
        if (client.userSession.user_id == message.user._id) {
            return null;
        }
    }
    return packet;
}
