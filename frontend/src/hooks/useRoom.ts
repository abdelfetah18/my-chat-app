import { useEffect, useState } from "react";
import * as RoomsRest from "../rest_api/RoomsRest";

export default function useRoom(room_id?: string | undefined) {
    const [room, setRoom] = useState<Room>({
        name: '',
        bio: '',
        is_public: true,
        admin: {
            _id: '',
            username: '',
            bio: '',
            _createdAt: "",

        },
        total_members: 0,
        _createdAt: new Date(),
    });
    const [members, setMembers] = useState<RoomMember[]>([]);

    useEffect(() => {
        if (!room_id) {
            return;
        }

        RoomsRest.getRoomMembers(room_id).then(response => {
            if (response.status == "success") {
                setMembers(response.data);
            }
        });

        RoomsRest.getRoomById(room_id).then(response => {
            if (response.status == "success") {
                setRoom(response.data);
            }
        });
    }, [room_id]);

    const resetRoom = async (): Promise<void> => {
        let response = await RoomsRest.getRoomById(room_id!);
        if (response.status == "success") {
            setRoom(response.data);
        }
    }

    const createRoom = async (): Promise<Room> => {
        let response = await RoomsRest.createRoom({ ...room, profile_image: undefined, cover_image: undefined });
        if (response.status == "success") {
            return response.data;
        }
        throw new Error("Create Room Failed");
    }

    const upload_profile_image = async (room_id: string, profile_image: File): Promise<Asset> => {
        return await RoomsRest.uploadRoomProfileImage(room_id, profile_image);
    }

    const upload_cover_image = async (room_id: string, cover_image: File): Promise<Asset> => {
        return await RoomsRest.uploadRoomCoverImage(room_id, cover_image);
    }

    const leaveRoom = async () => {
        await RoomsRest.leaveRoom(room._id!);
    }

    const deleteRoom = async () => {
        await RoomsRest.deleteRoom(room._id!);
    }

    const updateRoom = async (): Promise<Room | null> => {
        let response = await RoomsRest.updateRoom(room);
        if (response.status == "success") {
            return response.data;
        }
        return null;
    }

    return {
        room,
        members,
        resetRoom,
        setRoom,
        createRoom,
        leaveRoom,
        deleteRoom,
        updateRoom,
        upload_profile_image,
        upload_cover_image
    };
}