// OpenWeatherMap API configuration
const API_KEY = 'b6fd43b81d2d04aafde4d5c88db4a10e'; // Free tier API key
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

// DOM Elements
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const geolocationBtn = document.getElementById('geolocationBtn');
const errorMessage = document.getElementById('errorMessage');
const loadingSpinner = document.getElementById('loadingSpinner');
const forecastContainer = document.getElementById('forecastContainer');

// Event Listeners
searchBtn.addEventListener('click', handleSearch);
geolocationBtn.addEventListener('click', handleGeolocation);
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleSearch();
});

// Handle search by city name
function handleSearch() {
    const city = searchInput.value.trim();
    if (city) {
        fetchWeatherByCity(city);
        searchInput.value = '';
    }
}

// Handle geolocation
function handleGeolocation() {
    if (navigator.geolocation) {
        showLoading(true);
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const { latitude, longitude } = position.coords;
                fetchWeatherByCoordinates(latitude, longitude);
            },
            (error) => {
                showLoading(false);
                showError('Unable to access your location. Please enable location access.');
            }
        );
    } else {
        showError('Geolocation is not supported by your browser.');
    }
}

// Fetch weather by city name
async function fetchWeatherByCity(city) {
    try {
        showLoading(true);
        showError('');
        
        const response = await fetch(
            `${BASE_URL}/weather?q=${city}&appid=${API_KEY}&units=metric`
        );
        
        if (!response.ok) {
            throw new Error('City not found');
        }
        
        const data = await response.json();
        displayWeather(data);
        fetchForecast(data.coord.lat, data.coord.lon);
    } catch (error) {
        showError(`Error: ${error.message}`);
    } finally {
        showLoading(false);
    }
}

// Fetch weather by coordinates
async function fetchWeatherByCoordinates(lat, lon) {
    try {
        showLoading(true);
        showError('');
        
        const response = await fetch(
            `${BASE_URL}/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
        );
        
        if (!response.ok) {
            throw new Error('Unable to fetch weather data');
        }
        
        const data = await response.json();
        displayWeather(data);
        fetchForecast(lat, lon);
    } catch (error) {
        showError(`Error: ${error.message}`);
    } finally {
        showLoading(false);
    }
}

// Display current weather
function displayWeather(data) {
    const {
        name,
        sys,
        main,
        weather,
        wind,
        clouds,
        visibility,
        coord
    } = data;

    // Update city name and date
    document.getElementById('cityName').textContent = `${name}, ${sys.country}`;
    document.getElementById('currentDate').textContent = new Date().toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    // Update weather icon and description
    const iconCode = weather[0].icon;
    document.getElementById('weatherIcon').src = `https://openweathermap.org/img/wn/${iconCode}@4x.png`;
    document.getElementById('description').textContent = weather[0].description;

    // Update temperature
    document.getElementById('temperature').textContent = `${Math.round(main.temp)}°C`;
    document.getElementById('feelsLike').textContent = `Feels like: ${Math.round(main.feels_like)}°C`;

    // Update details
    document.getElementById('humidity').textContent = `${main.humidity}%`;
    document.getElementById('windSpeed').textContent = `${wind.speed} m/s`;
    document.getElementById('pressure').textContent = `${main.pressure} hPa`;
    document.getElementById('visibility').textContent = `${(visibility / 1000).toFixed(1)} km`;
    document.getElementById('cloudiness').textContent = `${clouds.all}%`;

    // Update sunrise and sunset
    document.getElementById('sunrise').textContent = new Date(sys.sunrise * 1000).toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit'
    });
    document.getElementById('sunset').textContent = new Date(sys.sunset * 1000).toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit'
    });

    // Update coordinates
    document.getElementById('coordinates').textContent = `${coord.lat.toFixed(2)}, ${coord.lon.toFixed(2)}`;
}

// Fetch 5-day forecast
async function fetchForecast(lat, lon) {
    try {
        const response = await fetch(
            `${BASE_URL}/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
        );
        
        if (!response.ok) {
            throw new Error('Unable to fetch forecast data');
        }
        
        const data = await response.json();
        displayForecast(data.list);
    } catch (error) {
        console.error('Forecast error:', error);
    }
}

// Display 5-day forecast
function displayForecast(forecastList) {
    // Get one forecast per day (every 24 hours / 8 entries)
    const dailyForecasts = [];
    const seenDates = new Set();

    for (let i = 0; i < forecastList.length; i++) {
        const forecast = forecastList[i];
        const date = new Date(forecast.dt * 1000);
        const dateStr = date.toLocaleDateString();

        if (!seenDates.has(dateStr) && dailyForecasts.length < 5) {
            seenDates.add(dateStr);
            dailyForecasts.push(forecast);
        }
    }

    // Clear and populate forecast container
    forecastContainer.innerHTML = '';
    dailyForecasts.forEach(forecast => {
        const card = document.createElement('div');
        card.className = 'forecast-card';
        
        const date = new Date(forecast.dt * 1000);
        const iconCode = forecast.weather[0].icon;
        const temp = Math.round(forecast.main.temp);
        const description = forecast.weather[0].description;

        card.innerHTML = `
            <div class="forecast-date">${date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}</div>
            <img src="https://openweathermap.org/img/wn/${iconCode}@2x.png" alt="${description}" class="forecast-icon">
            <div class="forecast-temp">${temp}°C</div>
            <div class="forecast-desc">${description}</div>
        `;
        
        forecastContainer.appendChild(card);
    });
}

// Show/hide loading spinner
function showLoading(show) {
    loadingSpinner.classList.toggle('show', show);
}

// Show error message
function showError(message) {
    if (message) {
        errorMessage.textContent = message;
        errorMessage.classList.add('show');
    } else {
        errorMessage.classList.remove('show');
    }
}

// Load default weather on page load
window.addEventListener('load', () => {
    // Default to London
    fetchWeatherByCity('London');
});