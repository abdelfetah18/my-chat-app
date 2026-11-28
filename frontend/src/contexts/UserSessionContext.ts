import { createContext } from "react";

export default createContext<UserSession>({
    access_token: '',
    user: {
        _id: "",
        username: "",
        bio: "",
        _createdAt: "",
    },
});
