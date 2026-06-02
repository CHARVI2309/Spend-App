import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "spend-dev-secret-change-in-production-min-32-chars";

/**
 * Sign a JWT token for a user
 * @param {string} userId
 * @returns {string} signed token
 */
export function signToken(userId) {
  return jwt.sign({ userId }, JWT_SECRET, { expiresIn: "7d" });
}

/**
 * Express middleware to require authentication
 * Validates Bearer token and attaches userId to req
 */
export function requireAuth(req, res, next) {
  const header = req.headers.authorization;

  if (!header?.startsWith("Bearer ")) {
    return res.status(401).json({
      error: "Authentication required. Please log in to continue.",
      code: "AUTH_REQUIRED",
    });
  }

  const token = header.slice(7);

  try {
    const payload = jwt.verify(token, JWT_SECRET);
    req.userId = payload.userId;
    next();
  } catch (err) {
    const isExpired = err.name === "TokenExpiredError";
    return res.status(401).json({
      error: isExpired
        ? "Your session has expired. Please log in again."
        : "Invalid authentication token. Please log in again.",
      code: isExpired ? "TOKEN_EXPIRED" : "TOKEN_INVALID",
    });
  }
}
