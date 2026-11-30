/**
 * Returns true only for a positive safe integer.
 *
 * @param {unknown} value
 * @returns {boolean}
 */
export function isValidPullNumber(value) {
  return Number.isSafeInteger(value) && value > 0;
}
