// Global State
const state = {
    weatherData: null,
    useFahrenheit: false
};

// DOM Element Selectors
const elements = {
    searchForm: document.getElementById('search-form'),
    cityInput: document.getElementById('city-input'),
    weatherCard: document.getElementById('weather-card'),
    weatherContent: document.querySelector('.weather-content'),
    loadingState: document.querySelector('.loading-state'),
    
    // UI Values
    tempVal: document.getElementById('weather-temp'),
    tempUnitLbl: document.getElementById('weather-unit-lbl'),
    city: document.getElementById('weather-city'),
    time: document.getElementById('weather-time'),
    desc: document.getElementById('weather-desc'),
    humidity: document.getElementById('weather-humidity'),
    wind: document.getElementById('weather-wind'),
    pressure: document.getElementById('weather-pressure'),
    iconContainer: document.getElementById('weather-icon-container'),
    
    // Settings & chips
    unitToggle: document.getElementById('unit-toggle'),
    cityChips: document.querySelectorAll('.city-chip')
};

// Weather type map to SVG structures & background themes
const weatherThemes = {
    Clear: {
        themeClass: 'theme-clear',
        icon: '<i data-lucide="sun" class="weather-hero-icon clear-sun"></i>'
    },
    Clouds: {
        themeClass: 'theme-clouds',
        icon: '<i data-lucide="cloud-sun" class="weather-hero-icon clouds-cloud"></i>'
    },
    Rain: {
        themeClass: 'theme-rain',
        icon: '<i data-lucide="cloud-drizzle" class="weather-hero-icon rain-cloud"></i>'
    },
    Drizzle: {
        themeClass: 'theme-rain',
        icon: '<i data-lucide="cloud-rain" class="weather-hero-icon drizzle-cloud"></i>'
    },
    Thunderstorm: {
        themeClass: 'theme-thunderstorm',
        icon: '<i data-lucide="cloud-lightning" class="weather-hero-icon lightning-cloud"></i>'
    },
    Snow: {
        themeClass: 'theme-snow',
        icon: '<i data-lucide="snowflake" class="weather-hero-icon snow-icon"></i>'
    },
    Mist: {
        themeClass: 'theme-mist',
        icon: '<i data-lucide="cloud-fog" class="weather-hero-icon mist-icon"></i>'
    },
    Smoke: { themeClass: 'theme-mist', icon: '<i data-lucide="cloud-fog" class="weather-hero-icon mist-icon"></i>' },
    Haze: { themeClass: 'theme-mist', icon: '<i data-lucide="cloud-fog" class="weather-hero-icon mist-icon"></i>' },
    Dust: { themeClass: 'theme-mist', icon: '<i data-lucide="cloud-fog" class="weather-hero-icon mist-icon"></i>' },
    Fog: { themeClass: 'theme-mist', icon: '<i data-lucide="cloud-fog" class="weather-hero-icon mist-icon"></i>' },
    Sand: { themeClass: 'theme-mist', icon: '<i data-lucide="cloud-fog" class="weather-hero-icon mist-icon"></i>' },
    Ash: { themeClass: 'theme-mist', icon: '<i data-lucide="cloud-fog" class="weather-hero-icon mist-icon"></i>' },
    Squall: { themeClass: 'theme-rain', icon: '<i data-lucide="wind" class="weather-hero-icon wind-icon"></i>' },
    Tornado: { themeClass: 'theme-thunderstorm', icon: '<i data-lucide="wind" class="weather-hero-icon tornado-icon"></i>' }
};

// Kelvin Converter
function formatTemp(kelvinVal) {
    if (state.useFahrenheit) {
        // Kelvin to Fahrenheit: (K − 273.15) × 9/5 + 32
        const f = (kelvinVal - 273.15) * 1.8 + 32;
        return Math.round(f);
    } else {
        // Kelvin to Celsius: K - 273.15
        const c = kelvinVal - 273.15;
        return Math.round(c);
    }
}

// Update UI display
function updateWeatherUI() {
    if (!state.weatherData) return;
    
    const data = state.weatherData;
    
    // Update temperature and units
    elements.tempVal.textContent = formatTemp(data.Temperature);
    elements.tempUnitLbl.textContent = state.useFahrenheit ? '°F' : '°C';
    
    // Set basic weather texts
    elements.city.textContent = data.City;
    elements.desc.textContent = data.Weather;
    elements.humidity.textContent = `${data.Humidity}%`;
    elements.wind.textContent = `${(data.WindSpeed * 3.6).toFixed(1)} km/h`; // conversion from m/s to km/h
    elements.pressure.textContent = `${data.Pressure} hPa`;
    
    // Update time signature
    const now = new Date();
    elements.time.textContent = `Last updated: ${now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
    
    // Theme and Icon shifting based on Weather Main Type
    const mainWeather = data.WeatherMain || 'Clouds';
    const config = weatherThemes[mainWeather] || weatherThemes.Clouds;
    
    // Update Body CSS theme
    document.body.className = ''; // clear previous classes
    document.body.classList.add(config.themeClass);
    
    // Update icon
    elements.iconContainer.innerHTML = config.icon;
    
    // Render the icons
    if (window.lucide) {
        window.lucide.createIcons();
    }
    
    // Visual transition
    elements.loadingState.classList.add('hidden');
    elements.weatherContent.classList.remove('hidden');
    elements.weatherCard.classList.remove('loading');
}

// Fetch from API
async function fetchWeather(city = '') {
    // UI state loading transition
    elements.weatherCard.classList.add('loading');
    elements.loadingState.classList.remove('hidden');
    elements.weatherContent.classList.add('hidden');
    
    // Check if error block is visible, remove if so
    const errorBlock = elements.weatherCard.querySelector('.error-state');
    if (errorBlock) {
        errorBlock.remove();
    }
    
    const url = city ? `/get_weather_data?city=${encodeURIComponent(city)}` : '/get_weather_data';
    
    try {
        const response = await fetch(url);
        if (!response.ok) {
            const errData = await response.json();
            throw new Error(errData.error || 'Failed to retrieve meteorological telemetry.');
        }
        
        const result = await response.json();
        state.weatherData = result.data;
        updateWeatherUI();
        
        // Expose correct file downloads dynamically by resolving file system names 
        // if needed. Since download links are static relative routes on Flask, they don't strictly need query params,
        // but since downloading is based on the LAST fetched city, we keep downloading simple and consistent.
    } catch (error) {
        showError(error.message);
    }
}

// Render Error Card state
function showError(message) {
    elements.loadingState.classList.add('hidden');
    elements.weatherContent.classList.add('hidden');
    elements.weatherCard.classList.remove('loading');
    
    // Create error element
    const errDiv = document.createElement('div');
    errDiv.className = 'error-state';
    errDiv.innerHTML = `
        <i data-lucide="alert-triangle"></i>
        <p>Telemetry Failure</p>
        <span style="font-size: 0.85rem; color: #ef4444; margin-top: -0.5rem; display: block;">${message}</span>
        <button class="city-chip" style="margin-top: 0.5rem; border-color: rgba(239, 68, 68, 0.4); color: #ef4444;" onclick="fetchWeather()">Retry Base</button>
    `;
    
    elements.weatherCard.appendChild(errDiv);
    if (window.lucide) {
        window.lucide.createIcons();
    }
}

// Event Listeners Setup
elements.searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const city = elements.cityInput.value.trim();
    if (city) {
        fetchWeather(city);
    }
});

// Chips Selection
elements.cityChips.forEach(chip => {
    chip.addEventListener('click', () => {
        const city = chip.getAttribute('data-city');
        elements.cityInput.value = city;
        fetchWeather(city);
    });
});

// Temperature Unit Toggle
elements.unitToggle.addEventListener('change', (e) => {
    state.useFahrenheit = e.target.checked;
    updateWeatherUI();
});

// Init on Document Load
document.addEventListener('DOMContentLoaded', () => {
    // Initial fetch of default city (will fall back to base config value)
    fetchWeather();
    
    // Initialize icons
    if (window.lucide) {
        window.lucide.createIcons();
    }
});
