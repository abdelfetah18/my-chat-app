import { useContext, useEffect, useState } from "react";
import * as FriendsRest from "../rest_api/FriendsRest";
import ToastContext from "../contexts/ToastContext";

export default function useExplorePeople() {
    const toastManager = useContext(ToastContext);
    const [peopleMayKnow, setPeopleMayKnow] = useState<User[]>([]);

    useEffect(() => {
        FriendsRest.getPeopleMayKnow().then(response => {
            if (response.status == "success") {
                setPeopleMayKnow(response.data);
            }
        });
    }, []);

    const inviteFriend = async (user_id: string): Promise<Friend> => {
        let response = await FriendsRest.inviteFriend(user_id);
        if (response.status == "success") {
            toastManager.alertSuccess("Friend request sent successfuly.");

            setPeopleMayKnow(state => {
                let list = [...state];
                return list.filter(u => u._id != user_id);
            });

            return response.data;
        }
        toastManager.alertError("Something went wron.");
        throw new Error("inviteFriend failed");
    }

    return { peopleMayKnow, setPeopleMayKnow, inviteFriend };
}