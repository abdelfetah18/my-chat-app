interface ChatTarget {
    _id: string;
    name: string;
    username?: string;
    profile_image?: Asset;
}

interface Chat {
    _id: string;
    theme: string;
    target: ChatTarget;
    last_message?: ChatMessage;
    messages?: ChatMessage[];
    _createdAt?: string;
    bio?: string;
}
