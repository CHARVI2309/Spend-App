/**
 * Server-side global error handler middleware
 * Provides consistent, user-friendly error responses
 */

/**
 * Not Found (404) handler — must come after all routes
 */
export function notFound(req, res, next) {
  const err = new Error(`Route not found: ${req.method} ${req.originalUrl}`);
  err.status = 404;
  next(err);
}

/**
 * Global error handler — must have 4 params (err, req, res, next)
 */
export function errorHandler(err, req, res, next) {  // eslint-disable-line no-unused-vars
  // Log the full error server-side for debugging
  if (process.env.NODE_ENV !== "test") {
    console.error("[ERROR]", {
      message: err.message,
      status: err.status || 500,
      code: err.code,
      path: req.originalUrl,
      method: req.method,
      stack: process.env.NODE_ENV === "development" ? err.stack : undefined,
    });
  }

  const status = err.status || err.statusCode || 500;

  // Determine user-facing message
  let userMessage = err.message;

  // Handle specific PostgreSQL/database errors
  if (err.code === "23505") {
    // Unique constraint violation
    userMessage = "A record with these details already exists.";
  } else if (err.code === "23503") {
    // Foreign key violation
    userMessage = "Related record not found.";
  } else if (err.code === "23502") {
    // Not-null constraint violation
    userMessage = "Required field is missing.";
  } else if (err.code === "ECONNREFUSED" || err.code === "ETIMEDOUT") {
    // Database connection error
    userMessage = "Something went wrong, please retry in some time or connect with admin.";
  } else if (status === 500 && !err.isOperational) {
    // Unknown server error — don't leak internals
    userMessage = "Something went wrong, please retry in some time or connect with admin.";
  }

  res.status(status).json({
    error: userMessage,
    code: err.code || "INTERNAL_ERROR",
    // Only expose stack in development
    ...(process.env.NODE_ENV === "development" && { stack: err.stack }),
  });
}

/**
 * Create an operational error (known, handled errors)
 * @param {string} message
 * @param {number} status
 * @param {string} code
 */
export function createError(message, status = 400, code = "BAD_REQUEST") {
  const err = new Error(message);
  err.status = status;
  err.code = code;
  err.isOperational = true;
  return err;
}
