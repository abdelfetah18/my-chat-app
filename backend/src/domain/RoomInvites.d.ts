interface RoomInvite {
    _id?: string;
    token: string;
    room: Room | RefDocument;
    created_by: User | RefDocument;
    expires_at: string;
    _createdAt?: string;
}

class RoomInvites {
    client: DatabaseClient;
    createInvite(room_id: string, user_id: string, token: string, expires_at: string): Promise<RoomInvite>;
    getValidInvite(token: string, now: string): Promise<RoomInvite>;
    getRoomInvites(room_id: string): Promise<RoomInvite[]>;
    revokeInvite(room_id: string, invite_id: string): Promise<void>;
    deleteRoomInvites(room_id: string): Promise<void>;
}
