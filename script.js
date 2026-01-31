const apiKey = "f2f99df65cb5f814eb06e20396ac2fb5";
// Switched to 'forecast' endpoint to get min/max trends
const apiUrl = "https://api.openweathermap.org/data/2.5/forecast?units=metric&q=";

const cityInput = document.getElementById("cityInput");
const searchForm = document.getElementById("searchForm");
const cityNameDisplay = document.getElementById("cityName");

// Elements to update
const tempEl = document.getElementById("Temperature");
const minTempEl = document.getElementById("Minimum_Temperature");
const maxTempEl = document.getElementById("Maximum_Temperature");
const conditionEl = document.getElementById("Condition");

async function getWeather(city) {
    // Show loading state
    cityNameDisplay.innerHTML = "Loading...";
    conditionEl.innerHTML = "...";
    tempEl.innerHTML = "--";

    try {
        const response = await fetch(apiUrl + city + `&appid=${apiKey}`);

        if (!response.ok) {
            throw new Error("City not found");
        }

        const data = await response.json();

        // 1. Get City Details
        cityNameDisplay.innerHTML = `Weather Forecast (${data.city.name}, ${data.city.country})`;

        // 2. Get Current Weather (First item in the list)
        const current = data.list[0];
        tempEl.innerHTML = Math.round(current.main.temp);

        // 3. Update Condition (Capitalize first letter)
        const conditionText = current.weather[0].description;
        conditionEl.innerHTML = conditionText.charAt(0).toUpperCase() + conditionText.slice(1);

        // 4. Calculate True Min/Max for the next 24 hours (8 blocks of 3 hours)
        // We look at the next 8 data points to find the highest and lowest forecasted temp
        let minTemp = current.main.temp_min;
        let maxTemp = current.main.temp_max;

        // Loop through the next 8 items (approx 24 hours)
        for (let i = 0; i < 8; i++) {
            const item = data.list[i];
            if (item.main.temp_min < minTemp) minTemp = item.main.temp_min;
            if (item.main.temp_max > maxTemp) maxTemp = item.main.temp_max;
        }

        minTempEl.innerHTML = Math.round(minTemp);
        maxTempEl.innerHTML = Math.round(maxTemp);

    } catch (error) {
        console.error(error);
        cityNameDisplay.innerHTML = "City not found. Try again.";
        tempEl.innerHTML = "--";
        minTempEl.innerHTML = "--";
        maxTempEl.innerHTML = "--";
        conditionEl.innerHTML = "N/A";
    }
}

// Event Listener for Search
searchForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const city = cityInput.value.trim();
    if (city) {
        getWeather(city);
    }
});

// Load default city on startup
//getWeather("Washington");