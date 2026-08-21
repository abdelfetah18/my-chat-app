import ToastContext from "../contexts/ToastContext";
import Toast from "../components/Toast";
import _Navigation from "../components/_Navigation";
import useToast from "../hooks/useToast";
import { Outlet, useLocation } from "react-router";

const PATHS: Record<string, string> = {
    '/': 'Home',
    '/explore': 'Explore',
    '/create_room': 'Create Room',
    '/chat': 'Chat',
    '/chat/[chat_id]': 'Chat',
    '/rooms': 'Rooms',
    '/rooms/[room_id]': 'Rooms',
    '/friends': 'Freinds',
    '/settings': 'Settings',
    '/user/[user_id]': 'User Profile',
    '/sign_in': 'Sign In',
    '/sign_up': 'Sign up',
};

export default function UnAuthenticatedRoute() {
    const toastManager = useToast();
    const location = useLocation();

    const getPageTitle = (): string => {
        const pathname = location.pathname;
        const pageTitle = PATHS[pathname];
        if (pageTitle) {
            return pageTitle;
        }

        return 'NOT FOUND';
    };

    return (
        <ToastContext.Provider value={toastManager}>
            <div className='flex flex-row background h-screen w-screen'>
                <_Navigation page={location.pathname} />
                <div className='h-full w-5/6 bg-[#f1f5fe] rounded-l-3xl flex flex-col items-center justify-center'>
                    <div className='w-11/12 text-center font-semibold text-3xl py-2 text-black'>{getPageTitle()}</div>
                    <Outlet />
                </div>
            </div>
            <Toast />
        </ToastContext.Provider>
    );
}