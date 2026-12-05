import UserContext from "../contexts/UserContext";
import useUser from "../hooks/useUser";
import Loading from "./Loading";

interface UserContextProviderProps {
    children: React.ReactNode;
}

export default function UserContextProvider({ children }: UserContextProviderProps) {
    const useUserValue = useUser();

    if (useUserValue.isLoading) {
        return <Loading message="Loading your account…" />;
    }

    return (
        <UserContext.Provider value={useUserValue}>
            {children}
        </UserContext.Provider>
    )
}
