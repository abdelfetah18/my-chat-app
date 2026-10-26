import { useState } from "react";
import { Cookies } from "react-cookie";
import { Icon } from "@iconify/react";
import EditProfile from "../components/EditProfile";

type Tab = "edit profile";
const tabs: Tab[] = ["edit profile"];

export default function SettingsPage() {
    const [selectedTab, setSelectedTab] = useState<Tab>("edit profile");
    const cookies = new Cookies();

    function LogoutHandler() {
        localStorage.clear();
        cookies.remove('access_token');
        window.location.href = "/sign_in";
    }

    return (
        <div className='w-full h-full flex py-8 overflow-auto'>
            <div className="w-1/4 flex flex-col">
                <div className="px-6 text-xl font-semibold">Settings</div>
                <div className="w-full px-6 flex flex-col gap-2 py-4">
                    {
                        tabs.map((tab, index) => {
                            const selectTab = () => {
                                setSelectedTab(tab);
                            }

                            return (
                                <div key={index} onClick={selectTab} className={`px-4 py-2 flex items-center gap-2 rounded-lg capitalize cursor-pointer duration-300 hover:bg-gray-200 ${selectedTab == tab ? "bg-gray-200" : ""}`}>
                                    {tab == "edit profile" && <Icon icon={'lucide:user-pen'} />}
                                    <span>{tab}</span>
                                </div>
                            )
                        })
                    }
                    <div onClick={LogoutHandler} className="px-4 py-2 flex items-center gap-2 rounded-lg cursor-pointer duration-300 hover:bg-gray-200 text-red-600">
                        <Icon icon={'lucide:log-out'} />
                        <span>Log out</span>
                    </div>
                </div>
            </div>
            <div className="w-3/4 h-full overflow-auto px-2">
                <div className="w-full min-h-full h-fit bg-white flex flex-col items-center rounded-lg px-8 py-6">
                    {selectedTab == "edit profile" && <EditProfile />}
                </div>
            </div>
        </div>
    );
}