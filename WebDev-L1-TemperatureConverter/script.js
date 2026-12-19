
const temperatureInput = document.getElementById("temperature");
const unitSelect = document.getElementById("unit");
const convertBtn = document.getElementById("convertBtn");

const errorMessage = document.getElementById("error");
const celsiusResult = document.getElementById("celsius");
const fahrenheitResult = document.getElementById("fahrenheit");
const kelvinResult = document.getElementById("kelvin");

const results = document.getElementById("results");

convertBtn.addEventListener("click", convertTemperature);

function convertTemperature() {

    const inputValue = temperatureInput.value.trim();
    const temperature = Number(inputValue);
    const unit = unitSelect.value;

    errorMessage.textContent = "";

    if (inputValue === "" || !Number.isFinite(temperature)) {
        showError("Please enter a valid numeric temperature.");
        return;
    }

    let celsius;
    let fahrenheit;
    let kelvin;

    // Convert input into Celsius first

    if (unit === "C") {
        celsius = temperature;
    }
    else if (unit === "F") {
        celsius = (temperature - 32) * 5 / 9;
    }
    else if (unit === "K") {
        celsius = temperature - 273.15;
    }

    // Check absolute zero

    if (celsius < -273.15) {
        showError("Temperature cannot be below absolute zero.");
        return;
    }

    // Convert Celsius into all three units

    fahrenheit = (celsius * 9 / 5) + 32;
    kelvin = celsius + 273.15;

    // Display results

    celsiusResult.textContent = `${formatValue(celsius)} °C`;
    fahrenheitResult.textContent = `${formatValue(fahrenheit)} °F`;
    kelvinResult.textContent = `${formatValue(kelvin)} K`;

    results.style.display = "block";
}

function formatValue(value) {
    const rounded = Number(value.toFixed(2));
    return Object.is(rounded, -0) ? "0.00" : rounded.toFixed(2);
}

function showError(message) {
    errorMessage.textContent = message;

    celsiusResult.textContent = "-- °C";
    fahrenheitResult.textContent = "-- °F";
    kelvinResult.textContent = "-- K";
}
