async function getWeather() {
  const city = document.getElementById("cityInput").value;

  const apiKey = "409228196475891ca9bd3fcf7e122260";

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  const response = await fetch(url);

  const data = await response.json();
  console.log(data.weather[0].icon);
  document.getElementById("cityName").innerText = data.name;

  document.getElementById("temperature").innerText = data.main.temp + " °C";

  document.getElementById("condition").innerText = data.weather[0].main;

  document.getElementById("humidity").innerText = data.main.humidity + "%";

  document.getElementById("wind").innerText = data.wind.speed + " km/h";

  document.getElementById("humidity").innerText = data.main.humidity + "%";

  document.getElementById("wind").innerText = data.wind.speed + " km/h";

  const iconCode = data.weather[0].icon;
  const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
  document.getElementById("weatherIcon").src = iconUrl;
}
