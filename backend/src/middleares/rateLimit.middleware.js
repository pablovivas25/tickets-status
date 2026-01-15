const rateLimit = require("express-rate-limit");

const apiRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: 100, // 100 requests por IP
  standardHeaders: true, // RateLimit-* headers
  legacyHeaders: false,
  message: {
    status: 429,
    error: "Demasiadas solicitudes, intente más tarde",
  },
});

module.exports = apiRateLimiter;
