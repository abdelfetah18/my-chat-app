import { useEffect, useState } from "react";
import * as RoomsRest from "../rest_api/RoomsRest";

export default function useRooms() {
    const [rooms, setRooms] = useState<Room[]>([]);

    useEffect(() => {
        RoomsRest.getMyRooms().then(response => {
            if (response.status == "success") {
                setRooms(response.data);
            }
        });
    }, []);

    return { rooms, setRooms };
}