<template>
  <div class="container">
    <h2>Comparativa de performance MySQL vs Redis-MySQL</h2>
    <canvas ref="chart"></canvas>
  </div>
</template>

<script>
import axios from "axios";
import {
  Chart,
  BarController,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js";

Chart.register(
  BarController,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
);

export default {
  name: "DashboardCompare",
  mounted() {
    this.loadData();
  },
  methods: {
    async loadData() {
      const fechaInicio = "2026-01-09";
      const fechaFinal = "2026-01-14";

      // 👉 usamos EXACTAMENTE los endpoints existentes
      const [mysqlTipo, redisTipo, mysqlFecha, redisFecha] = await Promise.all([
        axios.get(
          `http://localhost:3000/api/dashboard/ticket/cant_ticket_soporte/${fechaInicio}/${fechaFinal}`
        ),
        axios.get(
          `http://localhost:3000/api/dashboard/ticket/redis/cant_ticket_soporte/${fechaInicio}/${fechaFinal}`
        ),
        axios.get(
          `http://localhost:3000/api/dashboard/ticket/cant_ticket_fecha/${fechaInicio}/${fechaFinal}`
        ),
        axios.get(
          `http://localhost:3000/api/dashboard/ticket/redis/cant_ticket_fecha/${fechaInicio}/${fechaFinal}`
        ),
      ]);

      const tiempos = [
        mysqlTipo.data.tiempo_ms,
        redisTipo.data.tiempo_ms,
        mysqlFecha.data.tiempo_ms,
        redisFecha.data.tiempo_ms,
      ];

      this.renderChart(tiempos);
    },

    renderChart(tiempos) {
      new Chart(this.$refs.chart, {
        type: "bar",
        data: {
          labels: [
            "MySQL - Por Tipo",
            "Redis-MySQL - Por Tipo",
            "MySQL - Por Fecha",
            "Redis-MySQL - Por Fecha",
          ],
          datasets: [
            {
              label: "Tiempo de respuesta (ms)",
              data: tiempos,
              backgroundColor: [
                "rgba(54, 162, 235, 0.7)", // MySQL Tipo (azul)
                "rgba(75, 192, 192, 0.7)", // Redis Tipo (verde)
                "rgba(54, 162, 235, 0.7)", // MySQL Fecha (azul)
                "rgba(75, 192, 192, 0.7)", // Redis Fecha (verde)
              ],
              borderColor: [
                "rgba(54, 162, 235, 1)",
                "rgba(75, 192, 192, 1)",
                "rgba(54, 162, 235, 1)",
                "rgba(75, 192, 192, 1)",
              ],
              borderWidth: 1,
            },
          ],
        },
        options: {
          responsive: true,
          plugins: {
            legend: {
              display: true,
            },
            tooltip: {
              callbacks: {
                label: (context) => `${context.raw} ms`,
              },
            },
          },
          scales: {
            y: {
              beginAtZero: true,
              title: {
                display: true,
                text: "Milisegundos (ms)",
              },
            },
          },
        },
      });
    },
  },
};
</script>

<style scoped>
.container {
  max-width: 900px;
  margin: auto;
  padding: 20px;
}

h2 {
  text-align: center;
  margin-bottom: 30px;
}
</style>
