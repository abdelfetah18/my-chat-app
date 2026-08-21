import UserContext from "../contexts/UserContext";
import useUser from "../hooks/useUser";

interface UserContextProviderProps {
    children: React.ReactNode;
}

export default function UserContextProvider({ children }: UserContextProviderProps) {
    const useUserValue = useUser();

    return (
        <UserContext.Provider value={useUserValue}>
            {children}
        </UserContext.Provider>
    )
}