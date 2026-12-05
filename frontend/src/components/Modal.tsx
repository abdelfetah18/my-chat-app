import { AnimatePresence, type Variants, motion } from "framer-motion";
import { type useModalReturn } from "../hooks/useModal";
import { ModalContext } from "../contexts/ModalContext";
import { Icon } from "@iconify/react";
import { createPortal } from "react-dom";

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
            {createPortal(
                <AnimatePresence>
                    {isOpen && (
                        <motion.div
                            variants={animations[animationName]}
                            initial="close"
                            animate="open"
                            exit="close"
                            className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-auto bg-black/40 p-3 backdrop-blur-sm sm:p-6"
                        >
                            <div className="flex h-[min(88vh,900px)] w-[min(94vw,1200px)] flex-col overflow-auto rounded-2xl bg-white shadow-2xl">
                                <div className="flex w-full shrink-0 items-center justify-between gap-4 border-b border-slate-100 p-4 sm:px-6">
                                    <div className="flex min-w-0 flex-col">
                                        {title && title.length > 0 && <>
                                            <div className="text-xl font-semibold text-slate-900">{title}</div>
                                            <div className="text-sm text-slate-500">{description}</div>
                                        </>}
                                    </div>
                                    <button aria-label="Close dialog" onClick={() => close()} className="shrink-0 rounded-full bg-slate-100 p-2 text-slate-600 transition hover:bg-slate-200">
                                        <Icon icon="lucide:x" />
                                    </button>
                                </div>
                                <div className="flex w-full flex-1 flex-col overflow-auto p-3 sm:p-6">
                                    {children}
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>,
                document.body,
            )}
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
            scale: 1,
            transition: { duration: 0.3, ease: "easeInOut" },
        },
        close: {
            opacity: 0,
            scale: 0.97,
            transition: { duration: 0.3, ease: "easeInOut" },
        }
    },
    CenterScaleFadeIn: {
        open: {
            opacity: 1,
            scale: 1,
            transition: { duration: 0.3, ease: "easeOut" },
        },
        close: {
            opacity: 0,
            scale: 0.96,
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
