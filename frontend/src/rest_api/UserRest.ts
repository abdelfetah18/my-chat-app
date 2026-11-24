import axios from "axios";

interface UserRestResponse<T> {
    status: string;
    data: T;
    message?: string;
};

export async function getCurrentUser(): Promise<UserRestResponse<User>> {
    return await axios.get("/api/v1/user");
}

export interface UserProfileResponse {
    user: User;
    mutualRooms: Room[];
    mutualFriends: User[];
    isFriend: boolean;
    relationshipStatus: "none" | "sent" | "received" | "friend" | "self";
    relationshipId?: string;
}

export async function getUserProfile(user_id: string): Promise<UserRestResponse<UserProfileResponse>> {
    return await axios.get(`/api/v1/user/${user_id}`);
}

export async function updateUserProfile(updateUserForm: UpdateUserForm): Promise<UserRestResponse<User>> {
    return await axios.post("/api/v1/user/update", updateUserForm);
}

export async function uploadUserCoverImage(cover_image: File): Promise<UserRestResponse<Asset>> {
    let form = new FormData();
    form.append('cover_image', cover_image);
    return await axios.post('/api/v1/user/upload_cover_image', form);
}

export async function uploadUserProfileImage(profile_image: File): Promise<UserRestResponse<Asset>> {
    let form = new FormData();
    form.append('profile_image', profile_image);
    return await axios.post('/api/v1/user/upload_profile_image', form);
}
