/**
 * Copies a string of text to the user's clipboard.
 * Falls back to console warning/error if access is denied.
 * @param {string} text - The text to be copied
 * @returns {Promise<boolean>} Resolves to true if successful, false otherwise
 */
export async function copyToClipboard(text) {
  if (!navigator?.clipboard) {
    return false;
  }
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (error) {
    console.error("Clipboard copy failed:", error);
    return false;
  }
}
