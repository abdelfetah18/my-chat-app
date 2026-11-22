import { type ReactNode, useCallback, useState } from "react";
import TabsContext from "../contexts/TabsContext";

type TabsManagerProps = {
    defaultTab: string;
    children: ReactNode;
};

export const TabsManager: React.FC<TabsManagerProps> = ({
    defaultTab,
    children,
}) => {
    const [activeTab, setActiveTab] = useState(defaultTab);

    const goTo = useCallback((id: string) => {
        setActiveTab(id);
    }, []);

    return (
        <TabsContext.Provider value={{ activeTab, goTo }}>
            {children}
        </TabsContext.Provider>
    );
};
