const ticketService = require("../services/ticket.services");

exports.cantidadTicketPorTipo = async (req, res, next) => {
  try {
    const start = process.hrtime.bigint();
    const { fechaInicio, fechaFinal } = req.params;
    const result = await ticketService.cantidadTicketPorTipo(
      fechaInicio,
      fechaFinal
    );
    const end = process.hrtime.bigint();
    const tiempoMs = Number(end - start) / 1_000_000;

    res.json({
      source: "mysql",
      metric: "tickets_por_tipo",
      tiempo_ms: Number(tiempoMs.toFixed(2)),
      result,
    });
  } catch (error) {
    next(error);
  }
};
exports.cantidadTicketPorFecha = async (req, res, next) => {
  try {
    const start = process.hrtime.bigint();
    const { fechaInicio, fechaFinal } = req.params;
    const result = await ticketService.cantidadTicketPorFecha(
      fechaInicio,
      fechaFinal
    );
    const end = process.hrtime.bigint();
    const tiempoMs = Number(end - start) / 1_000_000;
    res.json({
      source: "mysql",
      metric: "tickets_por_fecha",
      tiempo_ms: Number(tiempoMs.toFixed(2)),
      result,
    });
  } catch (error) {
    next(error);
  }
};
