import { BrowserRouter, Route, Routes } from "react-router";
import HomePage from "./pages/HomePage";
import UnAuthenticatedRoute from "./layouts/UnAuthenticatedRoute";
import SignInPage from "./pages/SignInPage";
import AuthenticatedRoute from "./layouts/AuthenticatedRoute";
import SignUpPage from "./pages/SignUpPage";
import CreateRoomPage from "./pages/CreateRoomPage";
import SettingsPage from "./pages/SettingsPage";
import ExplorePage from "./pages/ExplorePage";
import ChatPage from "./pages/ChatPage";
import ChatDetailPage from "./pages/ChatDetailPage";
import FriendsPage from "./pages/FriendsPage";
import RoomsPage from "./pages/RoomsPage";
import RoomDetailPage from "./pages/RoomDetailPage";
import InviteRoomPage from "./pages/InviteRoomPage";
import UserProfilePage from "./pages/UserProfilePage";
import RenderHostingLoading from "./components/RenderHostingLoading";

export default function App() {
  return (
    <RenderHostingLoading>
      <BrowserRouter>
        <Routes>
          <Route element={<UnAuthenticatedRoute />}>
            <Route path="sign_in" element={<SignInPage />} />
            <Route path="sign_up" element={<SignUpPage />} />
          </Route>
          <Route element={<AuthenticatedRoute />}>
            <Route index element={<HomePage />} />
            <Route path="explore" element={<ExplorePage />} />
            <Route path="friends" element={<FriendsPage />} />
            <Route path="user/:user_id" element={<UserProfilePage />} />
            <Route path="settings" element={<SettingsPage />} />
            <Route path="create_room" element={<CreateRoomPage />} />
            <Route path="chat" element={<ChatPage />} />
            <Route path="chat/:chat_id" element={<ChatDetailPage />} />
            <Route path="rooms" element={<RoomsPage />} />
            <Route path="rooms/:room_id" element={<RoomDetailPage />} />
            <Route path="invite/:invite_token" element={<InviteRoomPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </RenderHostingLoading>
  )
}
