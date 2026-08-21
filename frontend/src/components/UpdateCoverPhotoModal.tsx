import { useRef, useState, type ChangeEvent } from "react";

interface UpdateCoverImageModalProps {
    onClose: () => void;
    onSave: (file: File) => Promise<void>;
}

export default function UpdateCoverImageModal({ onClose, onSave }: UpdateCoverImageModalProps) {
    const coverImageRef = useRef<File>(null);
    const [coverImageURL, setCoverImageURL] = useState("");

    const onSelectImage = (ev: ChangeEvent<HTMLInputElement>) => {
        const files = ev.target.files;
        if (files && files.length > 0) {
            coverImageRef.current = files[0];
            setCoverImageURL(URL.createObjectURL(coverImageRef.current!));
        }
    }

    return (
        <div className="w-full max-w-4xl h-full flex flex-col justify-between p-6 gap-6">
            {
                coverImageURL ? (
                    <div className="w-full h-80">
                        <img src={coverImageURL} className="w-full h-full object-cover rounded-xl" />
                    </div>
                ) : (
                    <div className="flex-1 flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-gray-300 bg-gray-50/50 p-8 transition-colors hover:bg-gray-50">
                        <div className="rounded-full bg-blue-50 p-4 text-primaryColor mb-4">
                            <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                        </div>

                        <div className="text-center">
                            <label className="cursor-pointer font-semibold text-primaryColor hover:text-secobg-secondaryColor">
                                <span>Choose a cover photo</span>
                                <input type="file" className="sr-only" accept="image/*" onChange={onSelectImage} />
                            </label>
                            <span className="text-gray-500"> or drag and drop</span>
                        </div>
                        <p className="mt-2 text-xs text-gray-400">Recommended size 1600x400px (PNG, JPG up to 10MB)</p>
                    </div>
                )
            }

            <div className="flex items-center justify-between border-t border-gray-100 py-4">
                <p className="text-xs text-gray-500">Image will be applied immediately to your public profile.</p>
                <div className="flex gap-3">
                    <button
                        type="button"
                        onClick={onClose}
                        className="rounded-lg px-5 py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-100 transition-colors"
                    >
                        Cancel
                    </button>
                    <button
                        type="button"
                        onClick={() => { coverImageRef.current && onSave(coverImageRef.current); onClose(); }}
                        className="rounded-lg bg-primaryColor px-5 py-2.5 text-sm font-medium text-white shadow-sm hover:bg-secondaryColor transition-colors"
                    >
                        Save Changes
                    </button>
                </div>
            </div>
        </div>
    );
}