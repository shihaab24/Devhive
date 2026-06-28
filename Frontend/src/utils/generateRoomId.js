/**
 * Generates a unique Room ID on the client side.
 * Format: devhive-XXXXXX where X is alphanumeric [a-z0-9]
 * @returns {string} The generated Room ID
 */
export function generateRoomId() {
  const charset = "abcdefghijklmnopqrstuvwxyz0123456789";
  let suffix = "";
  for (let i = 0; i < 6; i++) {
    const randomIndex = Math.floor(Math.random() * charset.length);
    suffix += charset[randomIndex];
  }
  return `devhive-${suffix}`;
}
