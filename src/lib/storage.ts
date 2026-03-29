import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { storage } from "../../firebase";

/**
 * Upload a file to Firebase Storage and return its public download URL.
 * Throws a descriptive error if the upload fails (e.g. Storage rules deny access).
 */
export const uploadFile = async (file: File, path: string): Promise<string> => {
    const storageRef = ref(storage, `${path}/${Date.now()}_${file.name}`);
    const snapshot = await uploadBytes(storageRef, file);
    return await getDownloadURL(snapshot.ref);
};

/**
 * Convert a File to a base64 data URL.
 * Used as a fallback when Firebase Storage is not configured / rules deny access.
 */
export const fileToBase64 = (file: File): Promise<string> =>
    new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = () => reject(new Error('Failed to read file'));
        reader.readAsDataURL(file);
    });

/**
 * Try Firebase Storage first; if that fails for any reason (rules, CORS, etc.)
 * fall back to a base64 data URL so the image is always usable locally.
 */
export const uploadFileSafe = async (file: File, path: string): Promise<string> => {
    try {
        return await uploadFile(file, path);
    } catch (err: any) {
        // If Firebase fails (e.g. Storage rules block the upload during development),
        // silently fall back to a base64 data URL so the image still shows in the preview.
        console.warn(`[storage] Firebase upload failed (${err?.code ?? err?.message}). Falling back to base64.`);
        return await fileToBase64(file);
    }
};
