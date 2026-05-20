export const getPagination = (query = {}) => {
  const page = Math.max(Number(query.page) || 1, 1);
  const limit = Math.min(Math.max(Number(query.limit) || 12, 1), 50);
  const from = (page - 1) * limit;
  const to = from + limit - 1;

  return { page, limit, from, to };
};

export const createPaginationMeta = ({ page, limit, count = 0 }) => {
  const totalPages = Math.max(Math.ceil(count / limit), 1);

  return {
    page,
    limit,
    total: count,
    totalPages,
    hasNextPage: page < totalPages,
    hasPreviousPage: page > 1,
  };
};
