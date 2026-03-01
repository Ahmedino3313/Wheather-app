console.log("Java Script is Working!");

const apiKey = "85dc045988f2226cfc89ed4733b85d7f";

const loadingText = document.getElementById("loading");
const weatherResult = document.getElementById("weatherResult");

function showLoading() {
    loadingText.style.display = "block";
    weatherResult.innerHTML = "<p>Fetching weather data...</p>";
}

function hideLoading() {
    loadingText.style.display = "none";
} 

function getWeather() {
    const city = document.getElementById("cityInput").value;

    if (city === "") {
        alert("Please enter a city name");
        return;
    }
    
    showLoading() 

    fetch (`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`)
    .then(res => {
        if (!res.ok) {
            throw new Error("Failed to fetch");
        }
        return res.json();
    })
    .then(data => displayWeather(data))
    .catch(() => {
        hideLoading();
        weatherResult.innerHTML = "<p>City not found ❌</p>";
    });

    setTimeout(() => {
        if (loadingText.style.display === "block") {
            weatherResult.innerHTML = "<p>Still loading... check your internet connection 🌐</p>";
        }
    }, 3000);
}

function displayWeather(data) {
    hideLoading();
    
    const icon = data.weather[0].icon;
    const iconUrl = `https://openweathermap.org/img/wn/${icon}@2x.png`;

    weatherResult.innerHTML = `
        <h3>${data.name}</h3>
        <img src="${iconUrl}" alt="Weather icon">
        <p>🌡Temperature: ${data.main.temp} &deg;C</p>
        <p>☁ Weather: ${data.weather[0].description}</p>
        `; 
}