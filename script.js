const form = document.getElementById("searchForm");
const cityInput = document.getElementById("cityInput");
const cityNameDisplay = document.getElementById("cityName");

const options = {
  method: "GET",
  headers: {
    "x-rapidapi-key": "0b52ccfbdemsh57016794a963986p1bae52jsn08e23b9aa212",
    "x-rapidapi-host": "visual-crossing-weather.p.rapidapi.com",
  },
};

async function getWeather(city) {
  cityNameDisplay.innerHTML = "Loading...";
  try {
    const url = `https://visual-crossing-weather.p.rapidapi.com/forecast?contentType=json&unitGroup=metric&aggregateHours=24&location=${city}&shortColumnNames=true`;
    const response = await fetch(url, options);
    const result = await response.json();
    
    if (!result.locations || Object.keys(result.locations).length === 0) {
        throw new Error("Location not found");
    }

    const locationData = Object.values(result.locations)[0];
    const today = locationData.values[0];

    cityNameDisplay.innerHTML = `Weather Forecast (${locationData.address})`;
    document.getElementById("Minimum_Temperature").innerHTML = today.mint;
    document.getElementById("Maximum_Temperature").innerHTML = today.maxt;
    document.getElementById("Temperature").innerHTML = today.temp;
    document.getElementById("Condition").innerHTML = today.conditions || "N/A";
  } catch (error) {
    console.error(error);
    cityNameDisplay.innerHTML = "City not found. Try again.";
  }
}

async function getWeatherForTable() {
  const cities = ["Gwalior", "Vadodara", "Mumbai", "Faridabad"];

  for (const city of cities) {
    try {
      const url = `https://visual-crossing-weather.p.rapidapi.com/forecast?contentType=json&unitGroup=metric&aggregateHours=24&location=${city}&shortColumnNames=true`;
      const response = await fetch(url, options);
      const result = await response.json();
      
      if (!result.locations) continue;

      const locationData = Object.values(result.locations)[0];
      const today = locationData.values[0];

      const tempEl = document.getElementById(`temp_${city}`);
      if (tempEl) {
          tempEl.innerHTML = today.temp + "°C";
          document.getElementById(`max_${city}`).innerHTML = today.maxt + "°C";
          document.getElementById(`min_${city}`).innerHTML = today.mint + "°C";
          document.getElementById(`cond_${city}`).innerHTML = today.conditions || "N/A";
      }
      
    } catch (error) {
      console.error(`Could not fetch data for ${city}:`, error);
    }
  }
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const city = cityInput.value;
  if (city) {
    getWeather(city);
  }
});
getWeather("Gwalior"); 
getWeatherForTable();