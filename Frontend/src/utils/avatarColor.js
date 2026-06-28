const palette = [
  "#6366f1",  // indigo
  "#8b5cf6",  // violet
  "#06b6d4",  // cyan
  "#10b981",  // emerald
  "#f59e0b",  // amber
  "#ef4444",  // red
  "#ec4899",  // pink
  "#14b8a6",  // teal
];

/**
 * Generates a deterministic color code from a username.
 * @param {string} username - The display name of the user
 * @returns {string} The hex color code
 */
export function getAvatarColor(username) {
  if (!username) return palette[0];
  let sum = 0;
  for (let i = 0; i < username.length; i++) {
    sum += username.charCodeAt(i);
  }
  return palette[sum % palette.length];
}

/**
 * Extracts initials from a username.
 * @param {string} username - The display name of the user
 * @returns {string} The capitalized first letter
 */
export function getInitials(username) {
  if (!username) return "?";
  return username.charAt(0).toUpperCase();
}
