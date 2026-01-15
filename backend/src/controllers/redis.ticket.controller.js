const redis = require("../config/redis");
const ticketService = require("../services/ticket.services");

exports.cantidadTicketTipoRedis = async (req, res, next) => {
  const start = process.hrtime.bigint();

  try {
    const { fechaInicio, fechaFinal } = req.params;
    const cachedKey = `ticket_por_tipo:${fechaInicio}:${fechaFinal}`;

    const cached = await redis.get(cachedKey);

    if (cached) {
      const end = process.hrtime.bigint();
      const tiempoMs = Number(end - start) / 1_000_000;

      return res.json({
        source: "redis",
        metric: "tickets_por_tipo",
        tiempo_ms: Math.round(tiempoMs),
        cache: true,
        result: JSON.parse(cached),
      });
    }

    // cache miss → va a MySQL
    const result = await ticketService.cantidadTicketPorTipo(
      fechaInicio,
      fechaFinal
    );

    await redis.setEx(cachedKey, 120, JSON.stringify(result));

    const end = process.hrtime.bigint();
    const tiempoMs = Number(end - start) / 1_000_000;

    return res.json({
      source: "redis",
      metric: "tickets_por_tipo",
      tiempo_ms: Math.round(tiempoMs),
      cache: false,
      result,
    });
  } catch (error) {
    next(error);
  }
};

exports.cantidadTicketFechaRedis = async (req, res, next) => {
  const start = process.hrtime.bigint();

  try {
    const { fechaInicio, fechaFinal } = req.params;
    const cachedKey = `ticket_por_fecha:${fechaInicio}:${fechaFinal}`;

    const cached = await redis.get(cachedKey);

    if (cached) {
      const end = process.hrtime.bigint();
      const tiempoMs = Number(end - start) / 1_000_000;

      return res.json({
        source: "redis",
        metric: "tickets_por_fecha",
        tiempo_ms: Number(tiempoMs.toFixed(2)),
        cache: true,
        result: JSON.parse(cached),
      });
    }

    const result = await ticketService.cantidadTicketPorFecha(
      fechaInicio,
      fechaFinal
    );

    await redis.setEx(cachedKey, 120, JSON.stringify(result));

    const end = process.hrtime.bigint();
    const tiempoMs = Number(end - start) / 1_000_000;

    return res.json({
      source: "redis",
      metric: "tickets_por_fecha",
      tiempo_ms: Number(tiempoMs.toFixed(2)),
      cache: false,
      result,
    });
  } catch (error) {
    next(error);
  }
};
