
import { put } from "@vercel/blob";

// Token provided for the project
const BLOB_TOKEN = "vercel_blob_rw_eqDlGRvtb0QRVbXf_I48qEn9ubn9vv5IQv5BaRtSgOebaUF";

export const uploadFile = async (file: File): Promise<string | null> => {
  try {
    // Generate a unique filename to prevent overwrites, although put() often handles this.
    // Adding timestamp ensures order and uniqueness.
    const filename = `${Date.now()}-${file.name}`;

    // Upload to Vercel Blob
    const result = await put(filename, file, {
      access: 'public',
      token: BLOB_TOKEN,
      contentType: file.type || 'application/octet-stream' // Ensure content type is set
    });

    return result.url;
  } catch (error) {
    console.error("Vercel Blob Upload Error:", error);
    return null;
  }
};
