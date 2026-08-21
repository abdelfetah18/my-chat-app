import { AnimatePresence, type Variants, motion } from "framer-motion";
import { type useModalReturn } from "../hooks/useModal";
import { ModalContext } from "../contexts/ModalContext";
import { Icon } from "@iconify/react";

interface ModalProps {
    children: React.ReactNode;
    useModal: useModalReturn;
    animationName?: AnimationName;
    title?: string;
    description?: string;
};

type AnimationName = 'CenterScaleFadeIn' | 'EdgeScaleFadeIn' | 'FadeIn'

export default function Modal({ children, useModal, animationName = 'CenterScaleFadeIn', title, description }: ModalProps) {
    const { isOpen, close } = useModal;

    return (
        <ModalContext.Provider value={useModal}>
            <AnimatePresence>
                {
                    isOpen && (
                        <motion.div
                            variants={animations[animationName]}
                            initial="close"
                            animate="open"
                            exit="close"
                            className="w-full h-screen bg-black/40 backdrop-blur-sm overflow-auto flex flex-col items-center justify-center absolute top-0 left-0 z-50"
                        >
                            <div className="w-5/6 h-5/6 flex flex-col bg-white overflow-auto rounded-lg">
                                <div className="w-full flex items-center flex-nowrap justify-between p-4">
                                    <div className="flex flex-col">
                                        {
                                            title && title.length > 0 && (
                                                <>
                                                    <div className="text-xl font-semibold text-black">{title}</div>
                                                    <div className="text-sm text-zinc-500">{description}</div>
                                                </>
                                            )
                                        }
                                    </div>
                                    <div onClick={() => close()} className="text-2xl bg-primaryColor rounded-full p-1 cursor-pointer hover:bg-secondaryColor active:scale-110 duration-300 text-white">
                                        <Icon icon={'lucide:x'} />
                                    </div>
                                </div>
                                <div className="w-full flex-grow flex flex-col items-center py-8 overflow-auto">
                                    {children}
                                </div>
                            </div>
                        </motion.div>
                    )
                }
            </AnimatePresence>
        </ModalContext.Provider>
    )
}

type AnimationNamesMap = {
    [key in AnimationName]: Variants;
};

const animations: AnimationNamesMap = {
    EdgeScaleFadeIn: {
        open: {
            opacity: 1,
            width: "100%",
            height: "100%",
            transition: { duration: 0.3, ease: "easeInOut" },
        },
        close: {
            opacity: 0,
            width: 0,
            height: 0,
            transition: { duration: 0.3, ease: "easeInOut" },
        }
    },
    CenterScaleFadeIn: {
        open: {
            opacity: 1,
            width: "100%",
            height: "100%",
            left: 0,
            top: 0,
            transition: { duration: 0.3, ease: "easeOut" },
        },
        close: {
            opacity: 0,
            width: "60%",
            height: "60%",
            left: "20%",
            top: "20%",
            transition: { duration: 0.3, ease: "easeOut" },
        }
    },
    FadeIn: {
        open: {
            opacity: 1,
            transition: { duration: 0.3, ease: "easeOut" },
        },
        close: {
            opacity: 0,
            transition: { duration: 0.3, ease: "easeOut" },
        }
    }
}