
const cityText = document.querySelector("#city");
const infoBox = document.querySelector("#infoBox");
const cityNameT = document.querySelector("#cityName");
const countryT = document.querySelector("#country");
const tempT = document.querySelector("#temp");
const feelsLikeT = document.querySelector("#feelsLike");
const conditionT = document.querySelector("#condition");
const humidityT = document.querySelector("#humidity");
const windSpeedT = document.querySelector("#windspeed");
const locationT = document.querySelector("#location");
const provinceT = document.querySelector("#province");
const tempboxT = document.querySelector("#tempbox");
const iconT = document.querySelector("#icon");
const errorT = document.querySelector("#error");
let city;

function getWeatherDescription(code) {
  if (code === 0) return { text: "Clear Sky", icon: "☀️" };
  if (code >= 1 && code <= 3) return { text: "Partly Cloudy", icon: "⛅" };
  if (code >= 45 && code <= 48) return { text: "Foggy", icon: "🌫️" };
  if (code >= 51 && code <= 65) return { text: "Rainy", icon: "🌧️" };
  if (code >= 71 && code <= 77) return { text: "Snowy", icon: "❄️" };
  if (code >= 95) return { text: "Thunderstorm", icon: "⛈️" };
  return { text: "Unknown", icon: "🌡️" };
}


cityText.addEventListener("keydown", async (e) => {
  if (e.key === "Enter") {
    city = cityText.value.trim();

    

    let cityData = await getLocation(city);

    if (cityData) {

      
      let weatherData = await getWeather(cityData.lat, cityData.lon);

      {
        if (weatherData) {
          cityNameT.textContent = ` City Name: ${cityData.cityName}`
          countryT.textContent = `Country Name: ${cityData.country}`;
          locationT.textContent = `Latitude: ${cityData.lat} , Longitude: ${cityData.lon} `;
          provinceT.textContent = `Province: ${cityData.admin}`;

          const code = weatherData.current.weather_code;
          const conditionInfo = getWeatherDescription(code);
          
          tempT.textContent = `Temperature: ${weatherData.current.temperature_2m}°C`;
          feelsLikeT.textContent = `Feels Like: ${weatherData.current.apparent_temperature}°C`;
          humidityT.textContent = `Humidity: ${weatherData.current.relative_humidity_2m}%`;
          windSpeedT.textContent = `Wind Speed: ${weatherData.current.wind_speed_10m} km/h`;
          conditionT.textContent = `Condition: ${conditionInfo.text}`;
          iconT.textContent = conditionInfo.icon;

          infoBox.style.display="block";
          errorT.style.display="none";
        }
      }
    }

  }
})

async function getLocation(city) {

  try {
    let response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`)

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    let data = await response.json();
    if (!data.results || data.results.length === 0) {
      throw new Error(`❌ City not found.`);
    }

    console.log(data);
    const result = data.results[0];

    return {
      lat: result.latitude,
      lon: result.longitude,
      cityName: result.name,
      country: result.country || "N/A",
      admin: result.admin1 ||"N/A"
    };

  }
  catch (error) {
    errorT.textContent=`❌ City not found.`;
    errorT.style.display = "block";
    infoBox.style.display = "none";
  }
}
async function getWeather(lat, lon) {

  try {
    let response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m
    `)
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}❌ Couldn't retrieve weather data`);
    }
    let data = await response.json();
   
    return data;
  }
  catch (error) {
   errorT.textContent=error;
    errorT.style.display = "block";
    infoBox.style.display = "none";}
}
