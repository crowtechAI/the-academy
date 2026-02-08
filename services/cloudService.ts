
import { put, list } from "@vercel/blob";
import { StudentLedger } from "../types";

const BLOB_TOKEN = "vercel_blob_rw_eqDlGRvtb0QRVbXf_I48qEn9ubn9vv5IQv5BaRtSgOebaUF";
const LEDGER_FILENAME = "academy-ledger.json";

export const saveLedgerToCloud = async (ledger: StudentLedger): Promise<{ success: boolean; url?: string; error?: string }> => {
  try {
    // 1. Prepare the data
    const data = JSON.stringify(ledger, null, 2);
    
    // 2. Upload to Blob (Overwriting the specific filename to keep a single "Source of Truth")
    const { url } = await put(LEDGER_FILENAME, data, {
      access: 'public',
      token: BLOB_TOKEN,
      addRandomSuffix: false, // CRITICAL: Keeps the filename constant so we can find it later
      contentType: 'application/json'
    });

    return { success: true, url };
  } catch (error: any) {
    console.error("Cloud Save Error:", error);
    return { success: false, error: error.message || "Failed to save to cloud" };
  }
};

export const loadLedgerFromCloud = async (): Promise<{ success: boolean; ledger?: StudentLedger; error?: string }> => {
  try {
    // 1. List files to find our ledger
    // We use list() because the URL base might change or we just want to be sure it exists
    const { blobs } = await list({
      token: BLOB_TOKEN,
      prefix: LEDGER_FILENAME,
      limit: 1
    });

    if (blobs.length === 0) {
      return { success: false, error: "No cloud ledger found. Please 'Push to Cloud' first." };
    }

    // 2. Fetch the JSON content
    // We append a timestamp to the URL to bust browser/CDN caching
    const url = `${blobs[0].url}?t=${Date.now()}`;
    const response = await fetch(url);
    
    if (!response.ok) {
        throw new Error("Failed to download ledger file.");
    }

    const ledger = await response.json();
    return { success: true, ledger };

  } catch (error: any) {
    console.error("Cloud Load Error:", error);
    return { success: false, error: error.message || "Failed to load from cloud" };
  }
};
