import { useContext, useEffect, useState } from "react";
import { RoomsRest } from "../rest_api/RoomsRest";
import { ProtectedAxiosInstance } from "../utils/ProtectedAxiosInstance";
import UserSessionContext from "../contexts/UserSessionContext";

export default function useRooms() {
    const userSession = useContext(UserSessionContext);
    const roomsRest = new RoomsRest(new ProtectedAxiosInstance(userSession.access_token));
    const [rooms, setRooms] = useState<Room[]>([]);

    useEffect(() => {
        roomsRest.getMyRooms().then(response => {
            if (response.status == "success") {
                setRooms(response.data);
            }
        });
    }, []);

    return { rooms, setRooms };
}