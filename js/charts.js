
const charts = {};

const options = {
  responsive: true,
  maintainAspectRatio: false,
  interaction: {
    mode: "index",
    intersect: false
  },
  plugins: {
    legend: {
      labels: {
        color: "#aebbd4",
        usePointStyle: true
      }
    }
  },
  scales: {
    x: {
      grid: { display: false },
      ticks: { color: "#8996b2", maxTicksLimit: 8 }
    },
    y: {
      grid: { color: "rgba(145,162,198,.1)" },
      ticks: { color: "#8996b2" }
    }
  }
};

function createChart(id, config) {
  if (charts[id]) charts[id].destroy();

  charts[id] = new Chart(
    document.getElementById(id),
    config
  );
}

export function temperatureChart(hourly) {
  const times = hourly.time.slice(0, 24);
  const temperatures = hourly.temperature_2m.slice(0, 24);

  createChart("temperatureChart", {
    type: "line",
    data: {
      labels: times.map(time =>
        new Date(time).toLocaleTimeString("en-PH", {
          hour: "numeric",
          hour12: true
        })
      ),
      datasets: [{
        label: "Temperature °C",
        data: temperatures,
        borderColor: "#a78bfa",
        backgroundColor: "rgba(167,139,250,.13)",
        fill: true,
        tension: .4,
        pointRadius: 2,
        borderWidth: 2
      }]
    },
    options
  });
}

export function rainfallChart(daily) {
  createChart("rainChart", {
    type: "bar",
    data: {
      labels: daily.time.map(day =>
        new Date(day + "T12:00:00").toLocaleDateString(
          "en-PH",
          { weekday: "short" }
        )
      ),
      datasets: [{
        label: "Rainfall (mm)",
        data: daily.precipitation_sum,
        backgroundColor: "#53bfe8",
        borderRadius: 6
      }]
    },
    options
  });
}

export function airQualityChart(hourly) {
  const count = Math.min(24, hourly.time.length);

  createChart("airChart", {
    type: "line",
    data: {
      labels: hourly.time.slice(0, count).map(time =>
        new Date(time).toLocaleTimeString("en-PH", {
          hour: "numeric",
          hour12: true
        })
      ),
      datasets: [
        {
          label: "US AQI",
          data: hourly.us_aqi.slice(0, count),
          borderColor: "#a78bfa",
          tension: .35,
          pointRadius: 0,
          yAxisID: "y"
        },
        {
          label: "PM2.5 (µg/m³)",
          data: hourly.pm2_5.slice(0, count),
          borderColor: "#53d5e8",
          tension: .35,
          pointRadius: 0,
          yAxisID: "y1"
        }
      ]
    },
    options: {
      ...options,
      scales: {
        ...options.scales,
        y: {
          ...options.scales.y,
          position: "left",
          title: { display: true, text: "US AQI" }
        },
        y1: {
          position: "right",
          grid: { drawOnChartArea: false },
          ticks: { color: "#8996b2" },
          title: { display: true, text: "PM2.5 (µg/m³)" }
        }
      }
    }
  });
}
