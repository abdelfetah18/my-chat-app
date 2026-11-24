interface Friend {
    _id?: string;
    inviter?: User | RefDocument;
    user?: User | RefDocument;
    state?: "accept" | "request" | "reject";
    chat?: Chat;
    _createdAt?: string;
}

class Friends {
    client: DatabaseClient;


    getFriendRequests(user_id: string): Promise<Friend[]>;
    getPeopleMayKnow(user_id: string): Promise<User[]>;
    addFriend(user_id: string, friend_id: string): Promise<Friend>;
    acceptFriend(friend_id: string): Promise<Friend>;
    rejectFriend(friend_id: string): Promise<Friend>;
    getRelationship(user_id: string, other_user_id: string): Promise<Friend | undefined>;
    removeFriend(user_id: string, other_user_id: string): Promise<boolean>;
}
