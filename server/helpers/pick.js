export const pick = (source = {}, keys = []) =>
  keys.reduce((payload, key) => {
    if (source[key] !== undefined) payload[key] = source[key];
    return payload;
  }, {});
