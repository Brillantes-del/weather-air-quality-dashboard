
import { CITIES } from "./cities.js";

import { getDashboardData } from "./api.js";

import {
  temperatureChart,
  rainfallChart,
  airQualityChart
} from "./charts.js";

const $ = id => document.getElementById(id);

function format(value, digits = 0) {
  if (value == null || Number.isNaN(Number(value))) return "—";
  return Number(value).toFixed(digits);
}

function weatherDescription(code) {
  if (code === 0) return ["Clear sky", "☀️"];
  if ([1, 2].includes(code)) return ["Partly cloudy", "🌤️"];
  if (code === 3) return ["Overcast", "☁️"];
  if ([45, 48].includes(code)) return ["Fog", "🌫️"];
  if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(code))
    return ["Rain", "🌧️"];
  if ([71, 73, 75, 77, 85, 86].includes(code))
    return ["Snow", "❄️"];
  if ([95, 96, 99].includes(code))
    return ["Thunderstorm", "⛈️"];

  return ["Variable conditions", "🌤️"];
}

function getAQIStatus(value) {
  if (value == null) return ["Unavailable", "#8996b2"];
  if (value <= 50) return ["Good", "#53d6a0"];
  if (value <= 100) return ["Moderate", "#d7d96b"];
  if (value <= 150) return ["Unhealthy for sensitive groups", "#f5a85f"];
  if (value <= 200) return ["Unhealthy", "#ed777c"];
  if (value <= 300) return ["Very unhealthy", "#c18bfa"];
  return ["Hazardous", "#d96b8c"];
}

function updateWeather(current, city) {
  const [description, icon] =
    weatherDescription(current.weather_code);

  $("weatherIcon").textContent = icon;
  $("temperature").textContent =
    `${format(current.temperature_2m)}°`;

  $("condition").textContent = description;

  $("feelsLike").textContent =
    `${format(current.apparent_temperature)}°C`;

  $("humidity").textContent =
    `${format(current.relative_humidity_2m)}%`;

  $("wind").textContent =
    `${format(current.wind_speed_10m)} km/h`;

  $("cityName").textContent = city.name;

  $("localTime").textContent =
    new Date(current.time).toLocaleTimeString("en-PH", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true
    });
}

function updateAir(current) {
  const aqi = current.us_aqi;
  const [label, color] = getAQIStatus(aqi);

  $("aqiValue").textContent = format(aqi);
  $("aqiLabel").textContent = label;
  $("aqiLabel").style.color = color;

  const percentage = Math.min(
    100,
    Math.max(0, (Number(aqi) || 0) / 300 * 100)
  );

  $("aqiMeter").style.width = `${100 - percentage}%`;

  $("pm25").textContent =
    `${format(current.pm2_5, 1)} µg/m³`;

  $("pm10").textContent =
    `${format(current.pm10, 1)} µg/m³`;
}

function updateForecast(daily) {
  const grid = $("forecastGrid");
  grid.innerHTML = "";

  daily.time.forEach((day, index) => {
    const [description, icon] =
      weatherDescription(daily.weather_code[index]);

    const date = new Date(`${day}T12:00:00`);

    const label = index === 0
      ? "Today"
      : date.toLocaleDateString("en-PH", {
          weekday: "short"
        });

    const card = document.createElement("article");
    card.className = "forecast-card";

    card.innerHTML = `
      <div class="forecast-day">${label}</div>
      <div class="forecast-icon" title="${description}">${icon}</div>
      <div class="forecast-temps">
        ${format(daily.temperature_2m_max[index])}°
        <span>${format(daily.temperature_2m_min[index])}°</span>
      </div>
      <div class="forecast-rain">
        💧 ${format(daily.precipitation_sum[index], 1)} mm
      </div>
    `;

    grid.appendChild(card);
  });
}

async function loadDashboard() {
  const city = CITIES[$("citySelect").value];

  $("loading").classList.remove("hidden");
  $("refreshBtn").disabled = true;
  $("error").classList.add("hidden");

  try {
    const { weather, air } = await getDashboardData(city);

    if (!weather.current || !weather.hourly ||
        !weather.daily || !air.current || !air.hourly) {
      throw new Error("The API returned incomplete data.");
    }

    updateWeather(weather.current, city);
    updateAir(air.current);
    updateForecast(weather.daily);

    temperatureChart(weather.hourly);
    rainfallChart(weather.daily);
    airQualityChart(air.hourly);

    $("updated").textContent =
      "Updated " + new Date().toLocaleTimeString("en-PH", {
        hour: "numeric",
        minute: "2-digit"
      });

  } catch (error) {
    console.error(error);

    $("error").textContent =
      `${error.message} Check your internet connection and try again.`;

    $("error").classList.remove("hidden");

  } finally {
    $("loading").classList.add("hidden");
    $("refreshBtn").disabled = false;
  }
}

$("citySelect").addEventListener("change", loadDashboard);
$("refreshBtn").addEventListener("click", loadDashboard);

loadDashboard();
