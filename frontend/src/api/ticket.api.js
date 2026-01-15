import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000/api/dashboard/ticket",
});

export const getTipoMySQL = (i, f) => api.get(`/cant_ticket_soporte/${i}/${f}`);

export const getTipoRedis = (i, f) =>
  api.get(`/redis/cant_ticket_soporte/${i}/${f}`);

export const getFechaMySQL = (i, f) => api.get(`/cant_ticket_fecha/${i}/${f}`);

export const getFechaRedis = (i, f) =>
  api.get(`/redis/cant_ticket_fecha/${i}/${f}`);
