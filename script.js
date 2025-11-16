const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const resultDiv = document.getElementById("result");
const errorDiv = document.getElementById("error");

async function fetchWeather(city) {
  errorDiv.classList.add("hidden");
  resultDiv.classList.add("hidden");
  try {
    const resp = await fetch(`/weather?city=${encodeURIComponent(city)}`);
    const data = await resp.json();
    if (!resp.ok) {
      errorDiv.textContent = data.error || "Failed to fetch";
      errorDiv.classList.remove("hidden");
      return;
    }
    document.getElementById("loc").textContent = `${data.city}, ${data.country}`;
    document.getElementById("desc").textContent = `${data.weather_main} — ${data.weather_desc}`;
    const details = document.getElementById("details");
    details.innerHTML = "";
    const rows = [
      ["Temperature (°C)", data.temp_c],
      ["Feels like (°C)", data.feels_like_c],
      ["Humidity (%)", data.humidity],
      ["Pressure (hPa)", data.pressure],
      ["Wind speed (m/s)", data.wind_speed_m_s],
    ];
    rows.forEach(r => {
      const li = document.createElement("li");
      li.textContent = `${r[0]}: ${r[1] !== undefined && r[1] !== null ? r[1] : "N/A"}`;
      details.appendChild(li);
    });
    resultDiv.classList.remove("hidden");
  } catch (e) {
    errorDiv.textContent = "Client error: " + e.message;
    errorDiv.classList.remove("hidden");
  }
}

searchBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();
  if (!city) {
    errorDiv.textContent = "Please enter a city name.";
    errorDiv.classList.remove("hidden");
    return;
  }
  fetchWeather(city);
});

cityInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") searchBtn.click();
});
