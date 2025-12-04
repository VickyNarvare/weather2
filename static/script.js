// Modern Weather App JavaScript

let units = "metric"; // metric = °C, imperial = °F
const unitSymbol = () => units === "metric" ? "°C" : "°F";

// Event Listeners
document.addEventListener('DOMContentLoaded', function() {
    document.getElementById("toggleUnits").addEventListener("click", toggleUnits);
    document.getElementById("searchBtn").addEventListener("click", doSearch);
    document.getElementById("cityInput").addEventListener("keypress", handleKeyPress);
});

function toggleUnits() {
    units = units === "metric" ? "imperial" : "metric";
    document.getElementById("toggleUnits").textContent = unitSymbol();
}

function handleKeyPress(e) {
    if (e.key === "Enter") doSearch();
}

// Main search function
async function doSearch() {
    const city = document.getElementById("cityInput").value.trim();
    if (!city) return showError("Please enter a city name.");
    
    hideError();
    showLoading();
    
    try {
        const res = await fetch("/api/weather", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ city, units })
        });
        if (!res.ok) {
            const j = await res.json().catch(() => ({ error: "unknown" }));
            throw new Error(j.error || "Request failed");
        }
        const data = await res.json();
        renderWeather(data);
    } catch (err) {
        showError(err.message || "Failed to load weather");
    } finally {
        hideLoading();
    }
}

// UI Helper Functions
function showLoading() {
    document.getElementById("loading").style.display = "block";
    document.getElementById("mainContent").classList.add("hidden");
}

function hideLoading() {
    document.getElementById("loading").style.display = "none";
}

function showError(msg) {
    const el = document.getElementById("error");
    el.textContent = msg;
    el.classList.remove("hidden");
}

function hideError() {
    document.getElementById("error").classList.add("hidden");
}

// Utility Functions
function formatTime(ts) {
    const d = new Date(ts * 1000);
    return d.toLocaleString([], { hour: 'numeric', minute: 'numeric', hour12: true });
}

function formatDay(ts) {
    const d = new Date(ts * 1000);
    return d.toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' });
}

function getWeatherEmoji(weatherMain) {
    const weatherEmojis = {
        'Clear': '☀️',
        'Clouds': '☁️',
        'Rain': '🌧️',
        'Drizzle': '🌦️',
        'Thunderstorm': '⛈️',
        'Snow': '❄️',
        'Mist': '🌫️',
        'Fog': '🌫️',
        'Haze': '🌫️'
    };
    return weatherEmojis[weatherMain] || '🌤️';
}

// Main render function
function renderWeather(data) {
    document.getElementById("mainContent").classList.remove("hidden");
    document.getElementById("mainContent").classList.add("fade-in");
    
    // Main weather info
    document.getElementById("locationName").textContent = `${data.location.name || ""}${data.location.country ? ", " + data.location.country : ""}`;
    document.getElementById("weatherDesc").textContent = data.current.weather.description;
    document.getElementById("tempNow").textContent = Math.round(data.current.temp) + unitSymbol();
    
    // Weather details
    document.getElementById("humidity").textContent = (data.current.humidity || 0) + "%";
    document.getElementById("windSpeed").textContent = (data.current.wind_speed || 0).toFixed(1) + " m/s";
    document.getElementById("feelsLike").textContent = Math.round(data.current.feels_like) + unitSymbol();
    
    // Update weather icon
    document.querySelector(".weather-icon").textContent = getWeatherEmoji(data.current.weather.main);

    // Render hourly forecast
    renderHourlyForecast(data.hourly);
    
    // Render daily forecast
    renderDailyForecast(data.daily);
}

function renderHourlyForecast(hourlyData) {
    const hourlyEl = document.getElementById("hourly");
    hourlyEl.innerHTML = "";
    
    hourlyData.forEach((h, index) => {
        const div = document.createElement("div");
        div.className = "hour-card";
        div.style.animationDelay = `${index * 0.1}s`;
        div.innerHTML = `
            <div class="hour-time">${formatTime(h.dt)}</div>
            <div class="hour-icon">${getWeatherEmoji(h.weather.main)}</div>
            <div class="hour-temp">${Math.round(h.temp)}${unitSymbol()}</div>
            <div class="hour-rain">${Math.round((h.pop || 0) * 100)}%</div>
        `;
        hourlyEl.appendChild(div);
    });
}

function renderDailyForecast(dailyData) {
    const dailyEl = document.getElementById("daily");
    dailyEl.innerHTML = "";
    
    dailyData.forEach((d, index) => {
        const div = document.createElement("div");
        div.className = "day-card";
        div.style.animationDelay = `${index * 0.1}s`;
        div.innerHTML = `
            <div class="day-header">
                <div class="day-name">${formatDay(d.dt)}</div>
                <div class="day-icon">${getWeatherEmoji(d.weather.main)}</div>
            </div>
            <div class="day-desc">${d.weather.description}</div>
            <div class="day-temps">
                <span class="temp-high">${Math.round(d.temp.max)}${unitSymbol()}</span>
                <span class="temp-low">${Math.round(d.temp.min)}${unitSymbol()}</span>
            </div>
            <div class="day-rain">
                💧 ${Math.round((d.pop || 0) * 100)}% chance of rain
            </div>
        `;
        div.classList.add('fade-in');
        dailyEl.appendChild(div);
    });
}