(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root) root.OBNAR_I18N = api;
})(typeof globalThis === 'object' ? globalThis : this, function () {
  const DEFAULT_FALLBACK_LOCALE = 'ar';

  function normalizeLocale(locale) {
    return String(locale || 'ar').toLowerCase().startsWith('fr') ? 'fr' : 'ar';
  }

  function getDirection(locale, dictionaries) {
    const normalized = normalizeLocale(locale);
    const dictionary = dictionaries && dictionaries[normalized];
    const direction = dictionary && dictionary['meta.direction'];
    if (direction === 'ltr' || direction === 'rtl') return direction;
    return normalized === 'fr' ? 'ltr' : 'rtl';
  }

  function createTranslator(dictionaries, locale, options) {
    if (!dictionaries || typeof dictionaries !== 'object') {
      throw new TypeError('A locale dictionary collection is required.');
    }

    const settings = options || {};
    const selectedLocale = normalizeLocale(locale);
    const fallbackLocale = normalizeLocale(settings.fallbackLocale || DEFAULT_FALLBACK_LOCALE);

    return function translate(key, params) {
      const stableKey = String(key || '');
      const selectedDictionary = dictionaries[selectedLocale];
      const fallbackDictionary = dictionaries[fallbackLocale];
      let value = selectedDictionary && selectedDictionary[stableKey];

      if (typeof value !== 'string' && fallbackDictionary) {
        value = fallbackDictionary[stableKey];
      }
      if (typeof value !== 'string') return stableKey;

      return value.replace(/\{([a-zA-Z][\w]*)\}/g, function (placeholder, name) {
        if (params && Object.prototype.hasOwnProperty.call(params, name)) {
          return String(params[name]);
        }
        return placeholder;
      });
    };
  }

  return {
    normalizeLocale: normalizeLocale,
    getDirection: getDirection,
    createTranslator: createTranslator
  };
});
