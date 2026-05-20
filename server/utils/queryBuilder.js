export const applyTextSearch = (query, fields = [], search = "") => {
  if (!search || fields.length === 0) return query;
  return query.or(fields.map((field) => `${field}.ilike.%${search}%`).join(","));
};

export const applyFilters = (query, filters = {}, allowedFilters = []) => {
  return allowedFilters.reduce((nextQuery, key) => {
    const value = filters[key];
    if (value === undefined || value === null || value === "") return nextQuery;

    if (["city", "state", "category", "status", "priority", "name", "title"].includes(key)) {
      return nextQuery.ilike(key, `%${value}%`);
    }

    return nextQuery.eq(key, value);
  }, query);
};

export const getSortConfig = (sort = "latest", sortMap = {}) => {
  return sortMap[sort] || sortMap.latest || { column: "created_at", ascending: false };
};
