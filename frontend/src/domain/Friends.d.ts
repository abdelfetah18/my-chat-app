interface Friend {
    _id?: string;
    inviter?: User | RefDocument;
    user?: User | RefDocument;
    state?: "accept" | "request" | "reject";
    chat?: Chat;
    _createdAt?: string;
}