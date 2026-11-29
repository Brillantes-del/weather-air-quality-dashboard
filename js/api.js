
const WEATHER_API =
  "https://api.open-meteo.com/v1/forecast";

const AIR_API =
  "https://air-quality-api.open-meteo.com/v1/air-quality";

async function fetchJSON(url) {
  const response = await fetch(url);

  if (!response.ok) {
    if (response.status === 429) {
      throw new Error("Too many requests. Please wait and retry.");
    }
    throw new Error(`API error: ${response.status}`);
  }

  const data = await response.json();

  if (data.error) {
    throw new Error(data.reason || "API returned an error.");
  }

  return data;
}

export function getWeatherURL(city) {
  const params = new URLSearchParams({
    latitude: city.latitude,
    longitude: city.longitude,
    current:
      "temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m",
    hourly:
      "temperature_2m,relative_humidity_2m,precipitation_probability",
    daily:
      "weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum",
    forecast_days: "7",
    timezone: "Asia/Manila"
  });

  return `${WEATHER_API}?${params}`;
}

export function getAirURL(city) {
  const params = new URLSearchParams({
    latitude: city.latitude,
    longitude: city.longitude,
    current: "us_aqi,pm2_5,pm10",
    hourly: "us_aqi,pm2_5,pm10",
    forecast_days: "5",
    timezone: "Asia/Manila"
  });

  return `${AIR_API}?${params}`;
}

export async function getDashboardData(city) {
  // Fetch both APIs at the same time.
  const [weather, air] = await Promise.all([
    fetchJSON(getWeatherURL(city)),
    fetchJSON(getAirURL(city))
  ]);

  return { weather, air };
}
