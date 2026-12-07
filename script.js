const form = document.getElementById("search-form");
const cityInput = document.getElementById("city");

const message = document.getElementById("message");
const result = document.getElementById("result");

const place = document.getElementById("place");
const icon = document.getElementById("icon");
const temp = document.getElementById("temp");
const desc = document.getElementById("desc");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");

// Weather condition mapping
function getWeatherInfo(code, isDay) {
    if (code === 0) return isDay ? ["Clear Sky", "☀️"] : ["Clear Sky", "🌙"];
    if (code <= 3) return ["Partly Cloudy", "⛅"];
    if (code <= 48) return ["Foggy", "🌫️"];
    if (code <= 57) return ["Drizzle", "🌦️"];
    if (code <= 67) return ["Rain", "🌧️"];
    if (code <= 77) return ["Snow", "❄️"];
    if (code <= 82) return ["Rain Showers", "🌧️"];
    if (code <= 86) return ["Snow Showers", "🌨️"];
    if (code <= 99) return ["Thunderstorm", "⛈️"];

    return ["Unknown", "🌡️"];
}

// Fetch weather data
async function getWeather(city) {
    try {
        message.textContent = "Fetching weather data...";
        result.hidden = true;

        // API 1: Geocoding
        const geoURL =
            `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;

        const geoResponse = await fetch(geoURL);

        if (!geoResponse.ok) {
            throw new Error("Location service unavailable.");
        }

        const geoData = await geoResponse.json();

        if (!geoData.results?.length) {
            throw new Error("City not found. Try another city.");
        }

        const location = geoData.results[0];

        // API 2: Current weather
        const weatherURL =
            `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,is_day&timezone=auto`;

        const weatherResponse = await fetch(weatherURL);

        if (!weatherResponse.ok) {
            throw new Error("Weather service unavailable.");
        }

        const weatherData = await weatherResponse.json();

        if (!weatherData.current) {
            throw new Error("Weather information is unavailable.");
        }

        // Extract weather information
        const current = weatherData.current;

        const [description, emoji] =
            getWeatherInfo(current.weather_code, current.is_day);

        // Update existing HTML elements
        place.textContent =
            `${location.name}, ${location.admin1 ? location.admin1 + ", " : ""}${location.country}`;

        temp.textContent =
            `${Math.round(current.temperature_2m)}°C`;

        desc.textContent = `${emoji} ${description}`;

        humidity.textContent =
            `${current.relative_humidity_2m}%`;

        wind.textContent =
            `${current.wind_speed_10m} km/h`;

        // Emoji is displayed in the description
        icon.hidden = true;

        result.hidden = false;
        message.textContent = "Weather updated successfully!";

    } catch (error) {
        result.hidden = true;
        message.textContent = error.message;
    }
}

// Handle search
form.addEventListener("submit", (event) => {
    event.preventDefault();

    const city = cityInput.value.trim();

    if (city) {
        getWeather(city);
    }
});
