interface User {
    _id: string;
    username: string;
    bio: string;
    profile_image?: Asset;
    cover_image?: Asset;
    rooms?: number;
    friends?: number;
    _createdAt?: string;
    birthdate?: string;
    email?: string;
    password?: string;
}

interface CreateUserForm {
    username: string;
    email: string;
    password: string;
}

interface UpdateUserForm {
    username: string;
    bio: string;
    profileImageId?: string | undefined;
    coverImageId?: string | undefined;
}