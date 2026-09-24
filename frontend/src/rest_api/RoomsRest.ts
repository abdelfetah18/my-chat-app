import axios from "axios";

interface RoomsRestResponse<T> {
    status: string;
    data: T;
};


export async function getExploreRooms(): Promise<RoomsRestResponse<Room[]>> {
    return await axios.get("/api/v1/room/explore");
}

export async function joinRoom(room_id: string): Promise<void> {
    await axios.post("/api/v1/room/join", { room_id });
}

export async function createRoom(room: Room): Promise<RoomsRestResponse<Room>> {
    return await axios.post("/api/v1/room/create", { room });
}

export async function leaveRoom(room_id: string): Promise<void> {
    await axios.post("/api/v1/room/leave", { room_id });
}

export async function deleteRoom(room_id: string): Promise<void> {
    await axios.post('/api/v1/room/delete', { room_id });
}

export async function updateRoom(room: Room): Promise<RoomsRestResponse<Room>> {
    return await axios.post("/api/v1/room/update", room);
}

export async function uploadRoomProfileImage(room_id: string, profile_image: File): Promise<Asset> {
    let form = new FormData();
    form.append('profile_image', profile_image);
    form.append('room_id', room_id);
    return await axios.post('/api/v1/room/upload_profile_image', form);
}

export async function uploadRoomCoverImage(room_id: string, cover_image: File): Promise<Asset> {
    let form = new FormData();
    form.append('cover_image', cover_image);
    form.append('room_id', room_id);
    return await axios.post('/api/v1/room/upload_cover_image', form);
}

export async function getRoomById(room_id: string): Promise<RoomsRestResponse<Room>> {
    return await axios.get(`/api/v1/room/${room_id}`);
}

export async function getMyRooms(): Promise<RoomsRestResponse<Room[]>> {
    return await axios.get("/api/v1/rooms");
}

export async function getRoomMembers(room_id: string): Promise<RoomsRestResponse<RoomMember[]>> {
    return await axios.get(`/api/v1/room/${room_id}/members`);
}