/**
 * Returns a displayable review count only for non-negative safe integers.
 * Invalid source values are omitted rather than rendered as misleading counts.
 */
export function getSafeReviewCount(value) {
  return Number.isSafeInteger(value) && value >= 0 ? value : undefined;
}
