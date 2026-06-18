const apiKey = 'aecf7244071fa47ccfc8899987edd866'; // Replace with your OpenWeatherMap API key

const cityInput = document.getElementById('cityInput');
const getWeatherBtn = document.getElementById('getWeatherBtn');
const weatherInfo = document.getElementById('weatherInfo');
const errorMsg = document.getElementById('errorMsg');

const cityNameEl = document.getElementById('cityName');
const tempEl = document.getElementById('temp');
const humidityEl = document.getElementById('humidity');
const conditionEl = document.getElementById('condition');

// Event listener for button click
getWeatherBtn.addEventListener('click', () => {
  const city = cityInput.value.trim();
  if (!city) {
    showError('Please enter a city name.');
    return;
  }
  fetchWeather(city);
});

// Fetch data from OpenWeatherMap API
async function fetchWeather(city) {
  errorMsg.textContent = '';
  weatherInfo.classList.add('hidden'); // Hide info during new request

  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`
    );

    if (!response.ok) {
      throw new Error('City not found');
    }

    const data = await response.json();

    // Populate DOM elements with API data
    cityNameEl.textContent = data.name + ', ' + data.sys.country;
    tempEl.textContent = data.main.temp.toFixed(1);
    humidityEl.textContent = data.main.humidity;
    conditionEl.textContent = data.weather[0].description;

    // Show weather info
    weatherInfo.classList.remove('hidden');
  } catch (error) {
    showError(error.message);
  }
}

// Display error messages
function showError(message) {
  errorMsg.textContent = message;
}