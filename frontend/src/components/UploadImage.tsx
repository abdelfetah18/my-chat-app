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
            <div className="flex flex-wrap items-center gap-2">
                <input ref={imageRef} type="file" accept="image/*" onChange={onImageChange} aria-label="Choose an image" hidden />
                {
                    isUploading ? (
                        <div className="w-full max-w-xs">
                            <div role="progressbar" aria-label="Image upload progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={uploadProgressPercent} className="h-2 overflow-hidden rounded-full bg-slate-200">
                                <div style={{ width: `${uploadProgressPercent}%` }} className="h-full rounded-full bg-primaryColor transition-[width] duration-300"></div>
                            </div>
                            <div className="mt-1 text-right text-xs text-slate-500">{uploadProgressPercent.toFixed(0)}% uploaded</div>
                        </div>
                    ) : (
                        <>
                            <button type="button" onClick={() => imageRef.current?.click()} className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-primaryColor/30">
                                <Icon icon="lucide:camera" /> Upload new photo
                            </button>
                            <button type="button" onClick={onRemoveImage} className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-primaryColor/30">
                                <Icon icon="lucide:trash" /> Remove
                            </button>
                        </>
                    )}
            </div>
        </div>
    )
}
