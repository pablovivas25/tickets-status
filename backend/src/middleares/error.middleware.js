module.exports = (err, req, res, next) => {
  console.error("🔥 Error:", err);

  const status = err.status || 500;

  res.status(status).json({
    status,
    message: err.message || "Error interno del servidor",
  });
};
