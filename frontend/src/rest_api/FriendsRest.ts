import axios from "axios";

interface FriendsRestResponse<T> {
    status: string;
    data: T;
};

export async function getPeopleMayKnow(): Promise<FriendsRestResponse<User[]>> {
    return await axios.get('/api/v1/user/people_may_know');
}

export async function getFriendRequests(): Promise<FriendsRestResponse<Friend[]>> {
    return await axios.get('/api/v1/user/friend_requests');
}

export async function acceptFriendRequest(friend_id: string): Promise<FriendsRestResponse<Friend>> {
    return await axios.post('/api/v1/user/accept', { friend_id });
}

export async function rejectFriendRequest(friend_id: string): Promise<FriendsRestResponse<Friend>> {
    return await axios.post('/api/v1/user/reject', { friend_id });
}

export async function inviteFriend(user_id: string): Promise<FriendsRestResponse<Friend>> {
    return await axios.post('/api/v1/user/invite', { friend_id: user_id });
}

export async function removeFriend(user_id: string): Promise<FriendsRestResponse<null>> {
    return await axios.post('/api/v1/user/remove_friend', { friend_id: user_id });
}

export async function getAllFriends(): Promise<FriendsRestResponse<Friend[]>> {
    return await axios.get('/api/v1/user/friends');
}
