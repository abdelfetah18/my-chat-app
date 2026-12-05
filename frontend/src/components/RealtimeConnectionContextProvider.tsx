import { RealtimeConnectionContext } from "../contexts/RealtimeConnectionContext";
import useRealtimeConnection from "../hooks/useRealtimeConnection";
import Loading from "./Loading";

interface RealtimeConnectionContextProviderProps {
    children: React.ReactNode;
}

export default function RealtimeConnectionContextProvider({ children }: RealtimeConnectionContextProviderProps) {
    const useRealtimeConnectionValue = useRealtimeConnection();

    if (!useRealtimeConnectionValue.isConnected) {
        return <Loading message="Connecting…" />;
    }

    return (
        <RealtimeConnectionContext.Provider value={useRealtimeConnectionValue}>
            {children}
        </RealtimeConnectionContext.Provider>
    )
}
