import axios, { type AxiosProgressEvent } from "axios";

interface UserRestResponse<T> {
    status: string;
    data: T;
    message?: string;
};

export async function uploadAsset(asset: File, onUploadProgress: (percent: number) => void): Promise<UserRestResponse<Asset>> {
    const form = new FormData();
    form.append('asset', asset);
    return await axios.post('/api/v1/asset', form, {
        onUploadProgress: (progressEvent: AxiosProgressEvent) => {
            const percent = progressEvent.progress ? progressEvent.progress * 100 : Math.round(
                (progressEvent.loaded * 100) / (progressEvent.total || asset.size)
            );
            onUploadProgress(percent);
        }
    });
}
