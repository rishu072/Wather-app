# 🌦️ Weather App

A simple and responsive Weather Application built using **HTML, CSS, and JavaScript** that allows users to search for any city and view its current weather conditions in real time.

The application uses the **Open-Meteo API** to retrieve geographical coordinates and current weather information without requiring an API key.

## 🚀 Live Demo

Add your GitHub Pages deployment URL here once deployed.

## ✨ Features

- 🔍 Search weather by city name
- 🌡️ Display current temperature in Celsius
- 🌤️ Show weather conditions with emojis
- 💧 Display relative humidity
- 💨 Display wind speed
- 🌍 Support for cities around the world
- ⚠️ Handle invalid city names and API errors
- 📱 Responsive user interface
- 🔑 No API key required

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Application structure |
| CSS3 | Styling and responsive design |
| JavaScript | Application logic and API integration |
| Open-Meteo API | Weather data |
| Geocoding API | Convert city names into coordinates |

## 📂 Project Structure

```text
Wather-app/
│
├── index.html       # Main application structure
├── style.css        # Application styling
├── script.js        # JavaScript and API integration
└── README.md        # Project documentation
```

## ⚙️ How It Works

The application follows a simple two-step API integration process:

**1. Geocoding API**

The city name is converted into latitude and longitude.

```text
https://geocoding-api.open-meteo.com/v1/search
```

**2. Weather Forecast API**

The coordinates are used to retrieve current weather information.

```text
https://api.open-meteo.com/v1/forecast
```

The application displays the following weather information:

- Temperature
- Weather condition
- Relative humidity
- Wind speed

## 💻 Installation and Setup

**Step 1: Clone the repository**

```bash
git clone https://github.com/rishu072/Wather-app.git
```

**Step 2: Open the project**

```bash
cd Wather-app
```

**Step 3: Run the application**

Open `index.html` in your browser or use the VS Code Live Server extension.

No API key or environment configuration is required.

## 🌐 API Credits

Weather data provided by [Open-Meteo](https://open-meteo.com/).

Geocoding service: [Open-Meteo Geocoding API](https://open-meteo.com/en/docs/geocoding-api)

## 🔮 Future Improvements

- 5-day weather forecast
- Weather icons and animations
- Current location weather detection
- Temperature unit conversion (°C / °F)
- Search history
- Improved mobile experience

## 👨‍💻 Author

**Rishu Raj**

- GitHub: [@rishu072](https://github.com/rishu072)
- LinkedIn: [Rishu Raj](https://www.linkedin.com/in/rishu-raj-0071b6324/)

## ⭐ Support

If you like this project, consider giving it a ⭐ on GitHub!

---

**Built with ❤️ using HTML, CSS, JavaScript, and Open-Meteo API.**
