import Loading from "../components/Loading";
import Navigation from "../components/Navigation";
import RealtimeConnectionContextProvider from "../components/RealtimeConnectionContextProvider";
import Toast from "../components/Toast";
import UserContextProvider from "../components/UserContextProvider";
import ToastContext from "../contexts/ToastContext";
import UserSessionContext from "../contexts/UserSessionContext";
import useToast from "../hooks/useToast";
import useUserSession from "../hooks/useUserSession";
import { Navigate, Outlet, useLocation } from "react-router";

export default function AuthenticatedRoute() {
    const toastManager = useToast();
    const { userSession, isLoading } = useUserSession();
    const location = useLocation();

    if (isLoading) {
        return <Loading />;
    }
    if (!userSession.access_token) {
        return <Navigate to="/sign_in" replace state={{ from: location }} />;
    }

    return (
        <ToastContext.Provider value={toastManager}>
            <UserSessionContext.Provider value={userSession} >
                <UserContextProvider>
                    <RealtimeConnectionContextProvider>
                        <div className='flex flex-row background h-screen w-full'>
                            <Navigation page={location.pathname} />
                            <div className='h-full flex-1 bg-[#f1f5fe] rounded-l-3xl flex flex-col items-center'>
                                <div className='h-full w-full bg-[#f1f5fe] rounded-l-3xl flex flex-col items-center'>
                                    <Outlet />
                                </div>
                            </div>
                        </div>
                        <Toast />
                    </RealtimeConnectionContextProvider>
                </UserContextProvider>
            </UserSessionContext.Provider>
        </ToastContext.Provider>
    )
}
