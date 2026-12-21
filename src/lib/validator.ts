/**
 * Validate a chapterId which can be in-valid in 2 cases:
 *
 * 1. if it's a string that is not numeric e.g. "test".
 * 2. if it's a numeric string but lies outside the range 1->114.
 *
 * @param {string} chapterId
 * @returns {boolean}
 */
export const isValidChapterId = (chapterId: string): boolean => {
  if (!/^\d+$/.test(chapterId.trim())) {
    return false;
  }
  const chapterIdNumber = Number(chapterId);
  return Number.isInteger(chapterIdNumber) && chapterIdNumber >= 1 && chapterIdNumber <= 114;
};

/**
 * Check whether the verse number is a valid positive integer.
 *
 * @param {string} verseId
 * @returns {boolean}
 */
export const isValidVerseNumber = (verseId: string): boolean => {
  if (!/^\d+$/.test(verseId.trim())) {
    return false;
  }
  const verseIdNumber = Number(verseId);
  return Number.isInteger(verseIdNumber) && verseIdNumber >= 1;
};
