const express = require("express");

const router = express.Router();

const ticketController = require("../controllers/ticket.controller");

const ticketControllerRedis = require("../controllers/redis.ticket.controller");

router.get(
  "/cant_ticket_soporte/:fechaInicio/:fechaFinal",
  ticketController.cantidadTicketPorTipo
);
router.get(
  "/cant_ticket_fecha/:fechaInicio/:fechaFinal",
  ticketController.cantidadTicketPorFecha
);

router.get(
  "/redis/cant_ticket_soporte/:fechaInicio/:fechaFinal",
  ticketControllerRedis.cantidadTicketTipoRedis
);

router.get(
  "/redis/cant_ticket_fecha/:fechaInicio/:fechaFinal",
  ticketControllerRedis.cantidadTicketFechaRedis
);

module.exports = router;
