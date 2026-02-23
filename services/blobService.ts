
import { put } from "@vercel/blob";

// Token provided for the project
const BLOB_TOKEN = "vercel_blob_rw_eqDlGRvtb0QRVbXf_I48qEn9ubn9vv5IQv5BaRtSgOebaUF";

// Fallback: Compresses image to save LocalStorage quota if Vercel Blob fails
const compressImage = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = (event) => {
      const img = new Image();
      img.src = event.target?.result as string;
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const MAX_WIDTH = 800; // Optimal size for AI OCR and visual analysis
        const MAX_HEIGHT = 800;
        let width = img.width;
        let height = img.height;

        if (width > height) {
          if (width > MAX_WIDTH) {
            height *= MAX_WIDTH / width;
            width = MAX_WIDTH;
          }
        } else {
          if (height > MAX_HEIGHT) {
            width *= MAX_HEIGHT / height;
            height = MAX_HEIGHT;
          }
        }
        
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx?.drawImage(img, 0, 0, width, height);
        
        // Output as highly compressed JPEG (70% quality)
        resolve(canvas.toDataURL('image/jpeg', 0.7)); 
      };
      img.onerror = (e) => reject(e);
    };
    reader.onerror = (e) => reject(e);
  });
};

export const uploadFile = async (file: File): Promise<string | null> => {
  try {
    const filename = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9.-]/g, '_')}`;

    // Upload to Vercel Blob
    const result = await put(filename, file, {
      access: 'public',
      token: BLOB_TOKEN,
      contentType: file.type || 'application/octet-stream' 
    });

    return result.url;
  } catch (error) {
    console.warn("Vercel Blob Upload Failed. Falling back to local compression:", error);
    
    // Fallback: If Vercel blob fails due to CORS or tokens, compress to Base64 string
    try {
        const base64Data = await compressImage(file);
        return base64Data;
    } catch (compressError) {
        console.error("Compression fallback failed:", compressError);
        return null;
    }
  }
};
