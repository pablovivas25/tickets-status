const db = require("../config/db");
const db_redis = require("../config/redis");

exports.cantidadTicketPorTipo = async (fechaInicio, fechaFinal) => {
  try {
    const [rows] = await db.query(
      `SELECT tipo.descripcion,COUNT(t.id) as cantidad
            FROM ticket as t 
            INNER JOIN tipo_ticket as tipo 
            ON tipo.id=t.id_tipo_ticket
            WHERE DATE(t.fecha) BETWEEN ? AND ?
            GROUP BY tipo.descripcion`,
      [fechaInicio, fechaFinal]
    );

    return rows;
  } catch (error) {
    throw error;
  }
};

exports.cantidadTicketPorFecha = async (fechaInicio, fechaFinal) => {
  try {
    const [rows] = await db.query(
      `SELECT 
      DATE(t.fecha) AS fecha,
      tt.descripcion AS tipo_ticket,
      COUNT(t.id) AS cantidad
      FROM ticket t
      JOIN tipo_ticket tt ON tt.id = t.id_tipo_ticket
      WHERE DATE(t.fecha) BETWEEN ? AND ?
      GROUP BY DATE(t.fecha), tt.descripcion
      ORDER BY fecha ASC`,
      [fechaInicio, fechaFinal]
    );

    return rows;
  } catch (error) {
    throw error;
  }
};
