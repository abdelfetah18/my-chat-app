import { Icon } from "@iconify/react";
import { useRef, useState, type ChangeEvent } from "react";

interface UploadImageProps {
    onUploadImage: (file: File, onUploadProgress: (percent: number) => void) => Promise<void>;
    onRemoveImage: () => void;
}

export default function UploadImage({ onUploadImage, onRemoveImage }: UploadImageProps) {
    const imageRef = useRef<HTMLInputElement>(null);
    const [isUploading, setIsUploading] = useState(false);
    const [uploadProgressPercent, setUploadProgressPercent] = useState(0);

    const onImageChange = async (event: ChangeEvent<HTMLInputElement>) => {
        try {
            event.preventDefault();
            setIsUploading(true);
            if (!event.target.files || event.target.files.length == 0) {
                return;
            }
            await onUploadImage(event.target.files[0], (percent) => setUploadProgressPercent(percent));
        } finally {
            setIsUploading(false);
        }
    }

    return (
        <div className="flex flex-col gap-2">
            <div className="text-gray-500 text-sm">We support PNGs, JPEGs and GIFs</div>
            <div className="flex flex-row items-center gap-2">
                <input ref={imageRef} type="file" accept="image/*" onChange={onImageChange} hidden />
                {
                    isUploading ? (
                        <div className="w-full bg-zinc-800 h-2 rounded-full">
                            <div style={{ width: `${uploadProgressPercent}%` }} className="bg-primaryColor h-full rounded-full duration-300"></div>
                            <div className="text-xs text-zinc-900 text-end">{uploadProgressPercent.toFixed(2)}%</div>
                        </div>
                    ) : (
                        <>
                            <div onClick={() => imageRef.current?.click()} className="px-4 py-2 flex flex-row items-center justify-center gap-2 rounded-full cursor-pointer bg-zinc-900 text-sm">
                                <Icon icon="lucide:camera" className="text-white text-sm" />
                                <div className="text-white">Upload new photo</div>
                            </div>
                            <div onClick={onRemoveImage} className="px-4 py-2 flex flex-row items-center justify-center gap-2 rounded-full cursor-pointer bg-zinc-400 text-sm">
                                <Icon icon="lucide:trash" className="text-white text-sm" />
                                <div className="text-white">Remove</div>
                            </div>
                        </>
                    )}
            </div>
        </div>
    )
}