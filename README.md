
# Atmos — Weather & Air Quality Dashboard

A responsive weather and air quality dashboard built with HTML, CSS, JavaScript, and Chart.js.

## Features

- Current weather conditions
- Temperature and humidity
- Wind speed and apparent temperature
- Air Quality Index (US AQI)
- PM2.5 and PM10 monitoring
- Hourly temperature chart
- Daily rainfall chart
- Air quality comparison chart
- Seven-day weather forecast
- Philippine city selection
- Responsive dark interface

## Technologies

- HTML5
- CSS3
- JavaScript ES Modules
- Chart.js 4
- Open-Meteo Weather API
- Open-Meteo Air Quality API

## API 1: Weather Forecast

Endpoint:
https://api.open-meteo.com/v1/forecast

Example request:
https://api.open-meteo.com/v1/forecast?latitude=8.4542&longitude=124.6319&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&hourly=temperature_2m,relative_humidity_2m,precipitation_probability&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum&forecast_days=7&timezone=Asia%2FManila

Documentation:
https://open-meteo.com/en/docs

## API 2: Air Quality

Endpoint:
https://air-quality-api.open-meteo.com/v1/air-quality

Example request:
https://air-quality-api.open-meteo.com/v1/air-quality?latitude=8.4542&longitude=124.6319&current=us_aqi,pm2_5,pm10&hourly=us_aqi,pm2_5,pm10&forecast_days=5&timezone=Asia%2FManila

Documentation:
https://open-meteo.com/en/docs/air-quality-api

## Charts and reasons

1. Temperature Trend — Line Chart
   Shows hourly temperature changes and helps users
   identify temperature patterns.

2. Rainfall Forecast — Bar Chart
   Compares daily precipitation and helps users
   identify days with higher expected rainfall.

3. Air Quality Monitoring — Dual-axis Line Chart
   Compares US AQI and PM2.5 measurements over time.

## Installation

1. Clone or download this repository.
2. Open the project in Visual Studio Code.
3. Install the Live Server extension.
4. Right-click index.html.
5. Select Open with Live Server.

## Data processing

The application fetches weather and air quality data
using JavaScript fetch() and Promise.all().

The API responses are transformed into chart labels,
temperature values, precipitation totals, AQI values,
and particulate matter measurements.

## Limitations

- Requires an internet connection.
- Weather and air quality are model-based estimates.
- Air quality data are not equivalent to physical
  monitoring station measurements.
- The air quality forecast has a shorter forecast
  horizon than the seven-day weather forecast.

## Credits

Weather and air quality data: Open-Meteo
Charts: Chart.js

##live link 

https://weather-air-quality-dashboard.netlify.app/

