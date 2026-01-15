const express = require("express");
const app = express();

const routes = require("./routes/index.routes");

const helmet = require("helmet");
const cors = require("cors");

const loggerMiddleware = require("./middleares/logger.middleware");

const rateLimitMiddleware = require("./middleares/rateLimit.middleware");

const errorMiddleware = require("./middleares/error.middleware");

const corsOptions = {
  origin: ["http://localhost:3000", "http://localhost:5173"],
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: true,
};

app.use(cors(corsOptions));
app.use(helmet()); //agrega niveles de seguridad
app.use(loggerMiddleware); //guardado del archivo log
app.use(rateLimitMiddleware);
app.use(express.json()); // necesarios para obtener los datos a traves de las cabeceras
app.use(routes);
app.use((req, res) => {
  res.status(404).json({
    message: "Endpoint no encontrado",
  });
});

app.use(errorMiddleware);

module.exports = app;
