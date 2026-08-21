import { createContext } from "react";

export default createContext<UserSession>({ access_token: '' });