import { createContext } from "react";
import type { UseUserReturnValue } from "../hooks/useUser";

export default createContext<UseUserReturnValue>({
    user: { _id: "", username: "", bio: "", _createdAt: "" },
    isLoading: true,
    updateUser: async () => { },
    uploadCoverImage: async () => undefined,
    uploadProfileImage: async () => undefined,
});
