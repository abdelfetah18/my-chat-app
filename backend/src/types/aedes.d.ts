import "aedes";

declare module "aedes" {
    interface Client {
        userSession: UserSession;
    }
}