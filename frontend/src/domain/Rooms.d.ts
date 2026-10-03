interface Room {
    _id?: string;
    name: string;
    chat?: Chat | RefDocument;
    profile_image?: Asset;
    cover_image?: Asset;
    bio: string;
    is_public: boolean;
    admin?: User | RefDocument;
    password?: string;
    _createdAt?: string | Date;
    total_members?: number;
}