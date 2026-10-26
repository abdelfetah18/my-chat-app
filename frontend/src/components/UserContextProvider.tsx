import UserContext from "../contexts/UserContext";
import useUser from "../hooks/useUser";

interface UserContextProviderProps {
    children: React.ReactNode;
}

export default function UserContextProvider({ children }: UserContextProviderProps) {
    const useUserValue = useUser();

    if (useUserValue.isLoading) {
        return "User is loading....";
    }

    return (
        <UserContext.Provider value={useUserValue}>
            {children}
        </UserContext.Provider>
    )
}