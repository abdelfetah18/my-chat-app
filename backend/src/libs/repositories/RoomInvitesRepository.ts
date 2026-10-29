import { ROOM_PROPS } from '../database/props.js';

export default class RoomInvitesRepository implements RoomInvites {
    client: DatabaseClient;

    constructor(client: DatabaseClient) {
        this.client = client;
    }

    async createInvite(room_id: string, user_id: string, token: string, expires_at: string): Promise<RoomInvite> {
        return await this.client.add<RoomInvite>('room_invite', {
            token,
            room: { _type: 'reference', _ref: room_id },
            created_by: { _type: 'reference', _ref: user_id },
            expires_at,
        });
    }

    async getValidInvite(token: string, now: string): Promise<RoomInvite> {
        return await this.client.get<{ token: string; now: string }, RoomInvite>(
            `*[_type=="room_invite" && token==$token && expires_at > $now][0]{ _id, token, expires_at, "room": room->${ROOM_PROPS}, "created_by": created_by->_id }`,
            { token, now },
        );
    }

    async getRoomInvites(room_id: string): Promise<RoomInvite[]> {
        return await this.client.get<{ room_id: string }, RoomInvite[]>(
            '*[_type=="room_invite" && room._ref==$room_id] | order(_createdAt desc){ _id, token, expires_at, _createdAt }',
            { room_id },
        );
    }

    async revokeInvite(room_id: string, invite_id: string): Promise<void> {
        await this.client.deleteByQuery<{ room_id: string; invite_id: string }>(
            '*[_type=="room_invite" && _id==$invite_id && room._ref==$room_id]',
            { room_id, invite_id },
        );
    }

    async deleteRoomInvites(room_id: string): Promise<void> {
        await this.client.deleteByQuery<{ room_id: string }>(
            '*[_type=="room_invite" && room._ref==$room_id]',
            { room_id },
        );
    }
}
