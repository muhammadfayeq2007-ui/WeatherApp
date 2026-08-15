# My Weather Forecaster

A lightweight weather forecasting web application built with vanilla HTML, CSS, and JavaScript. It fetches real-time weather details and geographical data using the Open-Meteo API.

## Features

* **City Search:** Get instant weather updates by typing a city name and pressing **Enter**.
* **Live Weather Data:** Displays temperature, "feels like" temperature, humidity, wind speed, and weather condition.
* **Visual Weather Icons:** Maps Open-Meteo weather codes directly to condition descriptions and expressive emojis.
* **Location Details:** Displays city name, province/state, country, latitude, and longitude.
* **Responsive UI:** Dark theme with glassmorphism effects, clean styling, and dynamic hover effects.
* **Error Handling:** Prompts clear error messages when a city cannot be located.

## Tech Stack

* **HTML5**
* **CSS3** (Flexbox, Backdrop Filter, Custom Fonts)
* **JavaScript (ES6+)** — Async/Await & Fetch API
* **APIs Used:**
  * [Open-Meteo Geocoding API](https://geocoding-api.open-meteo.com)
  * [Open-Meteo Forecast API](https://open-meteo.com)

## Project Structure

```text
.
├── index.html   # Markup structure
├── style.css    # Styling and responsive layout
└── index.js     # Fetch requests and DOM manipulation