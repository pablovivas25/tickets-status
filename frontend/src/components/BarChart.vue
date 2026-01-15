<script setup>
import { onMounted, watch } from "vue";
import { Chart } from "chart.js/auto";

const props = defineProps({
  labels: Array,
  values: Array,
  title: String,
});

let chartInstance = null;

const renderChart = () => {
  const ctx = document.getElementById(props.title);

  if (chartInstance) {
    chartInstance.destroy();
  }

  chartInstance = new Chart(ctx, {
    type: "bar",
    data: {
      labels: props.labels,
      datasets: [
        {
          label: props.title,
          data: props.values,
        },
      ],
    },
  });
};

onMounted(renderChart);
watch(() => props.values, renderChart);
</script>

<template>
  <canvas :id="title"></canvas>
</template>
