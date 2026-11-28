import { createContext } from "react";
import type { RealtimeConnection } from "../hooks/useRealtimeConnection";

export const RealtimeConnectionContext = createContext<RealtimeConnection>({
    subscribe: () => { return () => { } },
    publish: () => { },
    isConnected: false,
});
