import { useContext, useEffect, useState } from "react";
import * as FriendsRest from "../rest_api/FriendsRest";
import ToastContext from "../contexts/ToastContext";

export default function useFriendRequests() {
    const toastManager = useContext(ToastContext);
    const [friendRequests, setFriendRequests] = useState<Friend[]>([]);

    useEffect(() => {
        FriendsRest.getFriendRequests().then(response => {
            if (response.status == "success") {
                setFriendRequests(response.data);
            }
        });
    }, []);

    const acceptFriend = async (friend_id: string): Promise<Friend> => {
        let response = await FriendsRest.acceptFriendRequest(friend_id);
        if (response.status == "success") {
            toastManager.alertSuccess("Friend Request Accepted Successfuly");
            setFriendRequests(state => {
                let list = [...state];
                return list.filter(i => i._id != friend_id);
            });
            return response.data;
        } else {
            toastManager.alertError("Something went wrong");
        }
        throw new Error("acceptFriend failed");
    }

    const rejectFriend = async (friend_id: string): Promise<Friend> => {
        let response = await FriendsRest.rejectFriendRequest(friend_id);
        if (response.status == "success") {
            setFriendRequests(state => {
                let list = [...state];
                return list.filter(i => i._id != friend_id);
            });
            return response.data;
        }
        throw new Error("rejectFriend failed");
    }

    return { friendRequests, setFriendRequests, acceptFriend, rejectFriend };
}