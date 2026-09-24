import { useEffect, useState } from "react";
import * as FriendsRest from "../rest_api/FriendsRest";

export default function useAllFriends() {
    const [friends, setFriends] = useState<Friend[]>([]);

    useEffect(() => {
        getAllFriends();
    }, []);

    const getAllFriends = async () => {
        const response = await FriendsRest.getAllFriends();
        if (response.status == "success") {
            setFriends(response.data);
        }

    }

    return { friends };
}