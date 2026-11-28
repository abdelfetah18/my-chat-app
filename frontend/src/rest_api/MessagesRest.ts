import axios from "axios";

interface MessagesRestResponse<T> {
    status: string;
    data: T;
};


export async function sendImage(chat_id: string, image: File): Promise<MessagesRestResponse<ChatMessage>> {
    let form = new FormData();

    form.append('image', image);
    form.append('chat_id', chat_id);

    return await axios.post('/api/v1/chat/send_image', form);
}