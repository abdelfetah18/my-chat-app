type WSPTarget = "chat";
type WSPAction = "sendMessage";

interface WSPayload {
    target: WSPTarget;
    action: WSPAction;
    data: any;
}