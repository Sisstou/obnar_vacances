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

    const selectedDictionary = dictionaries[selectedLocale];
    const fallbackDictionary = dictionaries[fallbackLocale];

    function translate(key, params) {
      const stableKey = String(key || '');
      let value = selectedDictionary && selectedDictionary[stableKey];
      if (typeof value !== 'string' && fallbackDictionary) value = fallbackDictionary[stableKey];
      if (typeof value !== 'string') return stableKey;
      return value.replace(/\{([a-zA-Z][\w]*)\}/g, function (placeholder, name) {
        if (params && Object.prototype.hasOwnProperty.call(params, name)) return String(params[name]);
        return placeholder;
      });
    }

    function escapeRegex(value) {
      let escaped = '';
      for (const character of value) {
        if ('\\^$.*+?()[]{}|'.indexOf(character) >= 0) escaped += '\\';
        escaped += character;
      }
      return escaped;
    }

    const exactText = new Map();
    const templateText = [];
    if (fallbackDictionary && selectedDictionary && selectedLocale !== fallbackLocale) {
      Object.keys(fallbackDictionary).forEach(function (key) {
        const source = fallbackDictionary[key];
        const target = selectedDictionary[key];
        if (typeof source !== 'string' || typeof target !== 'string') return;
        const names = [];
        const tokenPattern = /\{([a-zA-Z][\w]*)\}/g;
        let match;
        let cursor = 0;
        let pattern = '^';
        while ((match = tokenPattern.exec(source)) !== null) {
          pattern += escapeRegex(source.slice(cursor, match.index)) + '(.+?)';
          names.push(match[1]);
          cursor = match.index + match[0].length;
        }
        if (names.length) {
          pattern += escapeRegex(source.slice(cursor)) + '  }

  return {
    normalizeLocale: normalizeLocale,
    getDirection: getDirection,
    createTranslator: createTranslator
  };
});
;
          templateText.push({ key: key, names: names, pattern: new RegExp(pattern) });
        } else if (!exactText.has(source)) {
          exactText.set(source, key);
        }
      });
    }

    translate.text = function (value) {
      const input = String(value == null ? '' : value);
      if (selectedLocale === fallbackLocale) return input;
      const exactKey = exactText.get(input);
      if (exactKey) return translate(exactKey);
      for (const entry of templateText) {
        const match = input.match(entry.pattern);
        if (!match) continue;
        const params = {};
        entry.names.forEach(function (name, index) { params[name] = match[index + 1]; });
        return translate(entry.key, params);
      }
      return input;
    };

    return translate;
  }

  return {
    normalizeLocale: normalizeLocale,
    getDirection: getDirection,
    createTranslator: createTranslator
  };
});
