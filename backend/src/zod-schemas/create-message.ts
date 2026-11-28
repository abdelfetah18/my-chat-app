import * as z from "zod";

export const createChatMessageSchema = z.object({
    chat_id: z.string().nonempty("chat_id is required"),
    user_id: z.string().nonempty("user_id is required"),
    message_content: z.string().nonempty("message_content is required"),
    message_type: z.enum(["text", "image"]),
});

export type CreateChatMessage = z.infer<typeof createChatMessageSchema>;
