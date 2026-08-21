interface Payload {
    chat_id: string;
    message_content: string;
    message_type: string;
}

class WebSocketServer extends WS {
    broadcast(eventName: string, payload: Payload): void;
}