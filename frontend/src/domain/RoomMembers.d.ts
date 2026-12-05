type RoomMemberRole = "admin" | "member";
interface RoomMember {
    _id?: string;
    room: Room | RefDocument;
    user: User | RefDocument;
    role: RoomMemberRole;
}