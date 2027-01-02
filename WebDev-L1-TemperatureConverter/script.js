
const converterForm = document.getElementById("converterForm");
const temperatureInput = document.getElementById("temperatureInput");
const unitSelect = document.getElementById("unitSelect");
const errorMessage = document.getElementById("errorMessage");

const celsiusResult = document.getElementById("celsiusResult");
const fahrenheitResult = document.getElementById("fahrenheitResult");
const kelvinResult = document.getElementById("kelvinResult");

converterForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const inputValue = temperatureInput.value.trim();
    const temperature = Number(inputValue);
    const unit = unitSelect.value;

    // Validate empty or invalid input
    if (inputValue === "" || !Number.isFinite(temperature)) {
        showError("Please enter a valid temperature.");
        return;
    }

    let celsius;

    // Convert the entered temperature into Celsius
    if (unit === "C") {
        celsius = temperature;
    } else if (unit === "F") {
        celsius = (temperature - 32) * 5 / 9;
    } else if (unit === "K") {
        celsius = temperature - 273.15;
    }

    // Absolute zero validation
    if (celsius < -273.15 - 1e-9) {
        showError("Temperature cannot be below absolute zero (-273.15 °C).");
        return;
    }

    // Calculate all three temperature units
    const fahrenheit = (celsius * 9 / 5) + 32;
    const kelvin = celsius + 273.15;

    // Display results
    errorMessage.textContent = "";

    celsiusResult.textContent = `${formatTemperature(celsius)} °C`;
    fahrenheitResult.textContent = `${formatTemperature(fahrenheit)} °F`;
    kelvinResult.textContent = `${formatTemperature(kelvin)} K`;
});

function formatTemperature(value) {
    const rounded = Number(value.toFixed(2));
    return (Object.is(rounded, -0) ? 0 : rounded).toFixed(2);
}

function showError(message) {
    errorMessage.textContent = message;
}
