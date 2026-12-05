import { FRIEND_PROPS, USER_PROPS } from "../database/props.js";

export default class FriendsRepository implements Friends {
    client: DatabaseClient;
    constructor(client: DatabaseClient) {
        this.client = client;
    }

    async acceptFriend(friend_id: string): Promise<Friend> {
        return await this.client.update<Friend>(friend_id, { state: 'accept' });
    }

    async addFriend(user_id: string, friend_id: string): Promise<Friend> {
        return await this.client.add<Friend>("friend", { inviter: { _type: "reference", _ref: user_id }, user: { _type: "reference", _ref: friend_id }, state: "request" });
    }

    async getFriendRequests(user_id: string): Promise<Friend[]> {
        return await this.client.get<{ user_id: string }, Friend[]>(`*[_type=="friend" && user._ref == $user_id && state=="request"]${FRIEND_PROPS}`, { user_id });
    }

    async rejectFriend(friend_id: string): Promise<Friend> {
        return await this.client.update<Friend>(friend_id, { state: 'reject' });
    }

    async getPeopleMayKnow(user_id: string): Promise<User[]> {
        return await this.client.get<{ user_id: string }, User[]>(`*[_type=="user" && _id != $user_id && !(_id in [...*[_type=="friend" && (user._ref == $user_id)].inviter._ref,...*[_type=="friend" && (inviter._ref == $user_id)].user._ref])]${USER_PROPS}`, { user_id });
    }

    async getFriends(user_id: string): Promise<Friend[]> {
        console.log({ user_id })
        return await this.client.get<{ user_id: string }, Friend[]>(`*[_type=="friend" && (user._ref == $user_id || inviter._ref == $user_id) && state=="accept"]${FRIEND_PROPS}`, { user_id });
    }

    async getRelationship(user_id: string, other_user_id: string): Promise<Friend | undefined> {
        return await this.client.get<{ user_id: string; other_user_id: string }, Friend>(
            `*[_type=="friend" && ((inviter._ref==$user_id && user._ref==$other_user_id) || (inviter._ref==$other_user_id && user._ref==$user_id)) && state in ["accept", "request"]][0]${FRIEND_PROPS}`,
            { user_id, other_user_id },
        );
    }

    async removeFriend(user_id: string, other_user_id: string): Promise<boolean> {
        const friendId = await this.client.get<{ user_id: string; other_user_id: string }, string>(
            `*[_type=="friend" && state=="accept" && ((inviter._ref==$user_id && user._ref==$other_user_id) || (inviter._ref==$other_user_id && user._ref==$user_id))][0]._id`,
            { user_id, other_user_id },
        );
        if (!friendId) return false;
        await this.client.delete(friendId);
        return true;
    }
}
