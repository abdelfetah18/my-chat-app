

import { ROOM_MEMBER_PROPS, } from "../database/props.js";

export default class RoomMembersRepository implements RoomMembers {
    client: DatabaseClient;
    constructor(client: DatabaseClient) {
        this.client = client
    }

    async addMember(room_id: string, user_id: string, role: RoomMemberRole): Promise<RoomMember> {
        // Preserve legacy memberships, then use a deterministic ID so concurrent
        // invite visits converge on one Sanity document without a read/write race.
        const existing = await this.client.get<{ room_id: string; user_id: string }, RoomMember>(
            `*[_type=="room_member" && room._ref==$room_id && user._ref==$user_id][0]`,
            { room_id, user_id },
        );
        if (existing) return existing;

        const id = `room_member-${room_id}-${user_id}`;
        return await this.client.createIfNotExists<RoomMember>("room_member", id, {
            room: { _type: "reference", _ref: room_id },
            user: { _type: "reference", _ref: user_id },
            role,
        });
    }

    async removeMember(room_id: string, user_id: string): Promise<void> {
        return await this.client.deleteByQuery<{ room_id: string, user_id: string }>("*[_type=='room_member' && user._ref==$user_id && room._ref==$room_id]", { room_id, user_id });

    }

    async deleteRoomMembers(room_id: string): Promise<void> {
        return await this.client.deleteByQuery<{ room_id: string }>("*[_type=='room_member' && room._ref==$room_id]", { room_id });
    }

    async getMembersByRoomId(room_id: string): Promise<RoomMember[]> {
        return await this.client.get<{ room_id: string }, RoomMember[]>(`*[_type=='room_member' && room._ref==$room_id]${ROOM_MEMBER_PROPS}`, { room_id });
    }
}
