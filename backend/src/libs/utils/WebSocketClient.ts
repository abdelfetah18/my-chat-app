import WS from 'ws';


export default class WebSocketClient extends WS implements WebSocketClient {
    broadcast(eventName: string, payload: Payload): void {
        this.send(JSON.stringify({ eventName, payload }));
    }
}