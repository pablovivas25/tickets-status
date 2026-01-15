const express = require("express");
const router = express.Router();

const ticketRoutes = require("./ticket.routes");

router.use("/api/dashboard/ticket", ticketRoutes);

module.exports = router;
