// 1. Paste your OpenWeatherMap API key below.
//    Get a free key at https://openweathermap.org/api (new keys can take up to a couple of hours to activate).
const API_KEY = "YOUR_API_KEY_HERE";

// Grab the page elements we need to update
const form = document.getElementById("search-form");
const input = document.getElementById("city");
const button = form.querySelector("button");
const message = document.getElementById("message");
const result = document.getElementById("result");

// Show a message; pass isError = true to style it as an error
function showMessage(text, isError = false) {
  message.textContent = text;
  message.classList.toggle("error", isError);
  message.hidden = !text;
}

// Fetch weather for a city and return the JSON data
async function fetchWeather(city) {
  const url =
    "https://api.openweathermap.org/data/2.5/weather" +
    `?q=${encodeURIComponent(city)}&units=metric&appid=${API_KEY}`;

  const response = await fetch(url);

  // Turn common failures into friendly errors
  if (response.status === 404) throw new Error("not-found");
  if (response.status === 401) throw new Error("bad-key");
  if (!response.ok) throw new Error("failed");

  return response.json();
}

// Put the weather data on the page
function showWeather(data) {
  document.getElementById("place").textContent = `${data.name}, ${data.sys.country}`;
  document.getElementById("temp").textContent = `${Math.round(data.main.temp)}°C`;
  document.getElementById("desc").textContent = data.weather[0].description;
  document.getElementById("humidity").textContent = `${data.main.humidity}%`;
  // API gives wind in metres/second; convert to km/h
  document.getElementById("wind").textContent = `${Math.round(data.wind.speed * 3.6)} km/h`;

  const icon = document.getElementById("icon");
  icon.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
  icon.alt = data.weather[0].main;

  result.hidden = false;
}

// Runs when the user submits the search form
form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const city = input.value.trim();
  if (!city) return;

  if (API_KEY === "YOUR_API_KEY_HERE") {
    result.hidden = true;
    showMessage("Add your API key in script.js to get started.", true);
    return;
  }

  button.disabled = true;
  result.hidden = true;
  showMessage("Loading…");

  try {
    const data = await fetchWeather(city);
    showMessage("");
    showWeather(data);
  } catch (error) {
    if (error.message === "not-found") {
      showMessage(`We couldn't find "${city}". Check the spelling or try a nearby city.`, true);
    } else if (error.message === "bad-key") {
      showMessage("The API key isn't working. Check it in script.js; new keys can take a while to activate.", true);
    } else {
      showMessage("Couldn't load the weather. Check your internet connection and try again.", true);
    }
  } finally {
    button.disabled = false;
  }
});
