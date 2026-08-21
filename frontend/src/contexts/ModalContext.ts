import { createContext } from "react";
import { type useModalReturn } from "../hooks/useModal";

export const ModalContext = createContext<useModalReturn>({
    isOpen: false,
    open: () => { },
    close: () => { }
});