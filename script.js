async function getWeather() {
  const city = document.getElementById("cityInput").value.trim();

  // FIX 3: Validate empty input
  if (!city) {
    showResult(`<p class="error">⚠ Please enter a city name</p>`);
    return;
  }

  const apiKey = "bdd4d9ef3f76c41741c494bd3f2e75ce";
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  showResult(`<p class="loading">⏳ Fetching weather...</p>`);

  try {
    const response = await fetch(url);
    const data = await response.json();

    // FIX 1: Compare cod as number (200) OR string ("404") — handles both
    if (data.cod !== 200 && data.cod !== "200") {
      showResult(`<p class="error">❌ City not found. Please check the spelling.</p>`);
      return;
    }

    const icon = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

    showResult(`
      <div class="weather-card">
        <h2>${data.name}, ${data.sys.country}</h2>
        <img src="${icon}" alt="${data.weather[0].description}" />
        <p class="temp">${Math.round(data.main.temp)}°C</p>
        <p class="desc">${data.weather[0].description}</p>
        <div class="details">
          <span>💧 Humidity: ${data.main.humidity}%</span>
          <span>🌬 Wind: ${data.wind.speed} m/s</span>
          <span>🌡 Feels like: ${Math.round(data.main.feels_like)}°C</span>
        </div>
      </div>
    `);
  } catch (error) {
    showResult(`<p class="error">⚠ Network error. Please try again.</p>`);
  }
}

function showResult(html) {
  document.getElementById("result").innerHTML = html;
}

// Allow pressing Enter to search
document.getElementById("cityInput").addEventListener("keydown", function (e) {
  if (e.key === "Enter") getWeather();
});