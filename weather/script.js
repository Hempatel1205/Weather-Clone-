
const API_KEY = "31143627be436700e6c8e40d2e7aff83";

async function getWeather() {
  const city = document.getElementById("cityInput").value.trim();

  if (!city) {
    document.getElementById("error").innerText =
      "Please enter a city name!";
    return;
  }

  try {
    document.getElementById("error").innerText = "";

    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`
    );

    if (!response.ok) {
      throw new Error("City not found!");
    }

    const data = await response.json();

    document.getElementById("city").innerText =
      `${data.name}, ${data.sys.country}`;

    document.getElementById("temperature").innerText =
      `${Math.round(data.main.temp)}°C`;

    document.getElementById("description").innerText =
      data.weather[0].description;

    document.getElementById("humidity").innerText =
      `${data.main.humidity}%`;

    document.getElementById("wind").innerText =
      `${(data.wind.speed * 3.6).toFixed(1)} km/h`;

    document.getElementById("feels").innerText =
      `${Math.round(data.main.feels_like)}°C`;

    document.getElementById("pressure").innerText =
      `${data.main.pressure} hPa`;

    document.getElementById("weatherIcon").src =
      `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

    const formatTime = (timestamp) => {
      return new Date(
        timestamp * 1000
      ).toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        timeZone: "UTC",
        timeZoneOffset: data.timezone
      });
    };

    const localTime = (timestamp) =>
      new Date((timestamp + data.timezone) * 1000)
        .toISOString().slice(11, 16);

    document.getElementById("sunrise").innerText =
      localTime(data.sys.sunrise);

    document.getElementById("sunset").innerText =
      localTime(data.sys.sunset);

    document.getElementById("date").innerText =
      new Date().toLocaleDateString("en-US", {
        weekday: "long",
        day: "numeric",
        month: "long"
      });

  } catch (error) {
    document.getElementById("error").innerText =
      error.message;
  }
}

// Load default city
getDefaultWeather();

function getDefaultWeather() {
  document.getElementById("cityInput").value = "Ahmedabad";
  getWeather();
}

// Search using Enter key
document.getElementById("cityInput")
  .addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
      getWeather();
    }
  });
