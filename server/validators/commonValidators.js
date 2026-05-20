const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

const fail = (res, message) =>
  res.status(400).json({ success: false, message, data: null, pagination: null });

export const validateId = (paramName = "id") => (req, res, next) => {
  if (!UUID_PATTERN.test(req.params[paramName])) {
    return fail(res, `Invalid ${paramName}`);
  }
  return next();
};

export const validateListQuery = (req, res, next) => {
  const { page, limit } = req.query;

  if (page !== undefined && (!Number.isInteger(Number(page)) || Number(page) < 1)) {
    return fail(res, "page must be a positive integer");
  }

  if (limit !== undefined && (!Number.isInteger(Number(limit)) || Number(limit) < 1 || Number(limit) > 50)) {
    return fail(res, "limit must be between 1 and 50");
  }

  return next();
};

export const requireFields = (fields = []) => (req, res, next) => {
  const missing = fields.filter((field) => req.body[field] === undefined || req.body[field] === "");
  if (missing.length > 0) {
    return fail(res, `Missing required fields: ${missing.join(", ")}`);
  }
  return next();
};
