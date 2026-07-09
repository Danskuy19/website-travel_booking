/* ===================================================
   WEATHER.JS — Destination weather widget (ES6 module)
   ---------------------------------------------------
   Uses the OpenWeather "Current Weather Data" API.
   IMPORTANT: This requires a free API key from
   https://openweathermap.org/api — it is intentionally
   NOT hardcoded here since this file is deployed
   publicly to Netlify. Set it via the input below or
   replace API_KEY with your own before deploying.
   =================================================== */

const API_KEY = ''; // <-- paste your OpenWeather API key here
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

const CITY_QUERY_MAP = {
  Bali: 'Denpasar,ID',
  Yogyakarta: 'Yogyakarta,ID',
  Bangkok: 'Bangkok,TH',
  Tokyo: 'Tokyo,JP',
  Paris: 'Paris,FR',
  Singapura: 'Singapore,SG',
  Seoul: 'Seoul,KR',
  'Labuan Bajo': 'Labuan Bajo,ID',
};

/**
 * Fetch current weather for a destination city.
 * Falls back to a friendly message if no API key is configured
 * or the request fails (e.g. offline, invalid key, rate limit).
 */
export async function fetchWeather(city) {
  const widget = document.querySelector('#weatherWidget');
  if (!widget) return;

  if (!API_KEY) {
    widget.innerHTML = `
      <i class="fa-solid fa-cloud-sun"></i>
      <div>
        <div class="weather-temp">--°C</div>
        <div class="weather-desc">Tambahkan API key OpenWeather di js/weather.js untuk mengaktifkan cuaca live</div>
      </div>`;
    return;
  }

  const query = CITY_QUERY_MAP[city] || city;
  widget.innerHTML = `<div class="skeleton" style="width:100%;height:60px;"></div>`;

  try {
    const res = await fetch(`${BASE_URL}?q=${encodeURIComponent(query)}&units=metric&lang=id&appid=${API_KEY}`);
    if (!res.ok) throw new Error('Weather request failed');
    const data = await res.json();

    const icon = mapIcon(data.weather?.[0]?.main);
    widget.innerHTML = `
      <i class="fa-solid ${icon}"></i>
      <div>
        <div class="weather-temp">${Math.round(data.main.temp)}°C</div>
        <div class="weather-desc">${data.weather?.[0]?.description || ''} · ${city}</div>
      </div>`;
  } catch (err) {
    console.error('weather.js:', err);
    widget.innerHTML = `
      <i class="fa-solid fa-cloud-question"></i>
      <div>
        <div class="weather-temp">--°C</div>
        <div class="weather-desc">Data cuaca tidak tersedia saat ini</div>
      </div>`;
  }
}

function mapIcon(condition) {
  const map = {
    Clear: 'fa-sun',
    Clouds: 'fa-cloud',
    Rain: 'fa-cloud-rain',
    Drizzle: 'fa-cloud-rain',
    Thunderstorm: 'fa-cloud-bolt',
    Snow: 'fa-snowflake',
    Mist: 'fa-smog',
    Haze: 'fa-smog',
  };
  return map[condition] || 'fa-cloud-sun';
}

/** Initialize weather widget for a select dropdown of cities (if present) */
export function initWeatherWidget() {
  const select = document.querySelector('#weatherCitySelect');
  if (!select) return;
  fetchWeather(select.value);
  select.addEventListener('change', () => fetchWeather(select.value));
}
