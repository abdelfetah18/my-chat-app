import { type Dispatch, type SetStateAction, useContext, useEffect, useState } from "react";
import * as RoomsRest from "../rest_api/RoomsRest";
import ToastContext from "../contexts/ToastContext";

interface ReturnValue {
    rooms: Room[];
    isLoading: boolean;
    setRooms: Dispatch<SetStateAction<Room[]>>;
    joinRoom: (room_id: string) => Promise<void>;
};

export default function useExploreRooms(): ReturnValue {
    const toastManager = useContext(ToastContext);
    const [rooms, setRooms] = useState<Room[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        RoomsRest.getExploreRooms().then(response => {
            if (response.status == "success") {
                setRooms(response.data);
            }
            setIsLoading(false);
        })
    }, []);

    const joinRoom = async (room_id: string): Promise<void> => {
        await RoomsRest.joinRoom(room_id);
        toastManager.alertSuccess("Joined successfuly");
        setRooms(state => {
            let list = [...state];
            return list.filter(r => r._id != room_id);
        });
    }

    return { rooms, isLoading, setRooms, joinRoom };
}