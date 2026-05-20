export const successResponse = (res, { statusCode = 200, message = "Request successful", data = null, pagination = null }) =>
  res.status(statusCode).json({
    success: true,
    message,
    data,
    pagination,
  });

export const errorResponse = (res, { statusCode = 500, message = "Internal server error", errors = null }) =>
  res.status(statusCode).json({
    success: false,
    message,
    data: null,
    pagination: null,
    errors,
  });
