"use strict";

// Helper function to create a response
const createResponse = (res, { success, message, data }, statusCode) => {
  return res.status(statusCode).json({
    success,
    message:
      message ||
      (success
        ? "Action completed successfully!"
        : "Failed to process request"),
    result: data,
  });
};

module.exports = {
  // Custom response for success
  success: (res, { message, data }, statusCode = 200) => {
    return createResponse(res, { success: true, message, data }, statusCode);
  },

  // Custom response for error
  error: (res, { message, data }, statusCode = 500) => {
    return createResponse(res, { success: false, message, data }, statusCode);
  },

  // Custom response for unauthorized access
  unauthorized: (res, { message, data }, statusCode = 401) => {
    return createResponse(
      res,
      {
        success: false,
        message: message || "You are not authorized to access this resource",
        data,
      },
      statusCode
    );
  },
};
