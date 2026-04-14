// ========================================
// WEATHER APP - PURE JAVASCRIPT VERSION
// ========================================

const API_KEY = '7509b876f7aef1d1b2c6c06025001ccd';

// Wait for page to load
document.addEventListener('DOMContentLoaded', function() {
    initWeatherApp();
});

function initWeatherApp() {
    // Cache DOM elements
    const cityInput = document.getElementById('cityInput');
    const weatherBtn = document.getElementById('weatherBtn');
    const weatherDiv = document.getElementById('weather');
    
    // Enter key support
    cityInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') getWeather();
    });
    
    // Button click
    if (weatherBtn) {
        weatherBtn.addEventListener('click', getWeather);
    }
    
    // Load default
    cityInput.value = 'London';
    getWeather();
}

async function getWeather() {
    const cityInput = document.getElementById('cityInput');
    const weatherDiv = document.getElementById('weather');
    
    const city = cityInput.value.trim();
    
    if (!city) {
        showError(weatherDiv, 'Please enter a city!');
        return;
    }
    
    if (!API_KEY || API_KEY.length < 20) {
        showError(weatherDiv, 'Invalid API key!');
        return;
    }
    
    showLoading(weatherDiv);
    
    try {
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
        );
        
        if (!response.ok) throw new Error(`City "${city}" not found 😢`);
        
        const data = await response.json();
        displayWeather(weatherDiv, data);
        
    } catch (error) {
        showError(weatherDiv, error.message);
    }
}

function displayWeather(weatherDiv, data) {
    weatherDiv.innerHTML = `
        <div class="weather-card">
            <h2>${data.name}, ${data.sys.country}</h2>
            <div class="temp">${Math.round(data.main.temp)}°C</div>
            <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png" 
                 alt="${data.weather[0].description}" class="weather-icon">
            <p class="description">${data.weather[0].description}</p>
            <div class="details">
                <p>Feels like: ${Math.round(data.main.feels_like)}°C</p>
                <p>Humidity: ${data.main.humidity}%</p>
                <p>Wind: ${data.wind.speed} m/s</p>
            </div>
        </div>
    `;
}

function showLoading(weatherDiv) {
    weatherDiv.innerHTML = '<p class="loading">🌤️ Loading weather...</p>';
}

function showError(weatherDiv, message) {
    weatherDiv.innerHTML = `<p class="error">❌ ${message}</p>`;
}

// Export for module use (optional)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { getWeather, initWeatherApp };
}