import { createContext } from "react";
import type { UseUserReturnValue } from "../hooks/useUser";

export default createContext<UseUserReturnValue>({
    user: { username: "", bio: "" },
    resetUser: async () => { },
    setUser: () => { },
    updateUser: async () => { },
    upload_cover_image: async () => { return { url: "" } },
    upload_profile_image: async () => { return { url: "" }; }
});