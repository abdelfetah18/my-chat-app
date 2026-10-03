interface ChatTarget {
    _id: string;
    name: string;
    profile_image?: string;
}

interface Chat {
    _id: string;
    theme: string;
    target: ChatTarget;
    last_message?: Message;
    messages?: Message[];
    _createdAt?: string;
    bio?: string;
}