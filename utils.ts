/**
 * Converts a Blob object to a Base64 encoded string.
 * This is necessary to prepare image data for the Gemini API.
 * @param blob The Blob object (e.g., an image file).
 * @returns A promise that resolves with the Base64 string (without the data URL prefix).
 */
export const blobToBase64 = (blob: Blob): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      // The result includes the data URL prefix (e.g., "data:image/jpeg;base64,"),
      // which needs to be removed for the API call.
      const base64String = (reader.result as string).split(',')[1];
      if (base64String) {
        resolve(base64String);
      } else {
        reject(new Error("Failed to convert blob to base64 string."));
      }
    };
    reader.onerror = (error) => {
      reject(error);
    };
    reader.readAsDataURL(blob);
  });
};