const API_KEY = "YOUR_API_KEY_HERE"; // Replace with your key

const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");

searchBtn.addEventListener("click", getWeather);

async function getWeather() {
  const city = cityInput.value;

  if (!city) {
    displayError("⚠ Please enter a city name!");
    return;
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

  try {
    const response = await fetch(url);

    if (response.status === 404) {
      displayError("❌ City not found!");
      return;
    }

    if (!response.ok) {
      displayError("⚠ Server error, try later.");
      return;
    }

    const data = await response.json();
    displayWeather(data);

  } catch (error) {
    displayError("⚠ Network error, check internet.");
  }
}

function displayWeather(data) {
  document.getElementById("error").textContent = "";

  document.getElementById("cityName").textContent = `${data.name}, ${data.sys.country}`;
  document.getElementById("temperature").textContent = `${data.main.temp}°C`;
  document.getElementById("description").textContent = data.weather[0].description;
  document.getElementById("humidity").textContent = `Humidity: ${data.main.humidity}%`;
  document.getElementById("wind").textContent = `Wind: ${data.wind.speed} m/s`;
  document.getElementById("icon").src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

  document.getElementById("weatherData").style.display = "block";
}

function displayError(msg) {
  document.getElementById("error").textContent = msg;
  document.getElementById("weatherData").style.display = "none";
}
