import { useEffect, useState } from "react";
import Loading from "./Loading";

interface RenderHostingLoadingProps {
    children: React.ReactNode;
}

const message = "The server is waking up after being inactive.\nThis may take a few moments. Thanks for your patience!";
export default function RenderHostingLoading({ children }: RenderHostingLoadingProps) {
    const [isUp, setIsUp] = useState(false);

    useEffect(() => {
        const interval = setInterval(async () => {
            const response = await fetch("/api/health");
            if (response.status == 200) {
                clearInterval(interval);
                setIsUp(true);
                return;
            }
        }, 3000);
    }, []);

    if (!isUp) {
        return <Loading message={message} />
    }

    return children;
}