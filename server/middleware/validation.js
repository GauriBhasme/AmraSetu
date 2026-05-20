const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

const isPositiveInteger = (value) => Number.isInteger(Number(value)) && Number(value) > 0;
const isNumber = (value) => value !== undefined && value !== "" && Number.isFinite(Number(value));

const fail = (res, message) =>
  res.status(400).json({
    success: false,
    data: null,
    pagination: null,
    message,
  });

export const validatePagination = (req, res, next) => {
  const { page, limit, sort } = req.query;

  if (page !== undefined && !isPositiveInteger(page)) {
    return fail(res, "Page must be a positive integer");
  }

  if (limit !== undefined && (!isPositiveInteger(limit) || Number(limit) > 50)) {
    return fail(res, "Limit must be a positive integer up to 50");
  }

  if (sort !== undefined && !["latest", "alphabetical"].includes(sort)) {
    return fail(res, "Sort must be either latest or alphabetical");
  }

  return next();
};

export const validateUuidParam = (paramName) => (req, res, next) => {
  if (!UUID_PATTERN.test(req.params[paramName])) {
    return fail(res, `Invalid ${paramName}`);
  }

  return next();
};

export const validateNearbyQuery = (req, res, next) => {
  const { latitude, longitude, radiusKm } = req.query;

  if (!isNumber(latitude) || !isNumber(longitude)) {
    return fail(res, "latitude and longitude are required numeric query parameters");
  }

  if (radiusKm !== undefined && (!isNumber(radiusKm) || Number(radiusKm) <= 0)) {
    return fail(res, "radiusKm must be a positive number");
  }

  return next();
};
