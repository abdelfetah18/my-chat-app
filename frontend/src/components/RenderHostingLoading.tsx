import { useEffect, useState } from "react";
import Loading from "./Loading";
import { sleep } from "../utils";

interface RenderHostingLoadingProps {
    children: React.ReactNode;
}

const message = "The server is waking up after being inactive.\nThis may take a few moments. Thanks for your patience!";
export default function RenderHostingLoading({ children }: RenderHostingLoadingProps) {
    const [isUp, setIsUp] = useState(false);

    const retryUntilSuccess = async () => {
        while (true) {
            try {
                const response = await fetch("/api/health");
                if (response.status == 200) {
                    setIsUp(true);
                    break;
                }
                await sleep(3000);
            } catch {
                await sleep(3000);
            }
        }
    }

    useEffect(() => {
        retryUntilSuccess();
    }, []);

    if (!isUp) {
        return <Loading message={message} />
    }

    return children;
}