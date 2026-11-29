/**
 * Display guards for untrusted stay-detail values. These helpers do not
 * calculate or validate booking prices, availability, or listing eligibility.
 */
export function getSafeDisplayPrice(value) {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0
    ? value
    : undefined;
}

export function getSafeDisplayCount(value, { allowZero = true } = {}) {
  if (!Number.isSafeInteger(value) || value < 0 || (!allowZero && value === 0)) {
    return undefined;
  }

  return value;
}
