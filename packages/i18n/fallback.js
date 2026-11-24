/** Missing translations explicitly use English. Present translations must retain the same tree shape. */
export function resolveMessages(english, localized = {}) {
  const tree = value => value !== null && typeof value === 'object' && !Array.isArray(value);
  const merge = (base, other, path) => {
    if (!tree(base) || !tree(other)) throw new Error(`catalogue_shape_mismatch:${path}`);
    const result = {...other};
    for (const [key, value] of Object.entries(base)) {
      const next = path ? `${path}.${key}` : key;
      const translated = other[key];
      if (typeof value === 'string') {
        if (translated !== undefined && typeof translated !== 'string') throw new Error(`catalogue_shape_mismatch:${next}`);
        result[key] = translated ?? value;
      } else {
        result[key] = merge(value, translated === undefined ? {} : translated, next);
      }
    }
    return result;
  };
  return merge(english, localized, '');
}
