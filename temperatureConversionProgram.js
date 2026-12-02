let celciusInput = document.getElementById("celsius");
let fahrenheitInput = document.getElementById("fahrenheit");
let input = document.getElementById("temp"); 
let submitButton = document.getElementById("tempSubmit");


submitButton.onclick = function () {
    let tempValue = Number(input.value);
    if (celciusInput.checked) {
        let fahrenheitValue = (tempValue * 9 / 5) + 32;
        alert(`${tempValue}°C is equal to ${fahrenheitValue.toFixed(2)}°F`);
    }
    else if (fahrenheitInput.checked) {
        let celciusValue = (tempValue - 32) * 5 / 9;
        alert(`${tempValue}°F is equal to ${celciusValue.toFixed(2)}°C`);
    }
    else {
        alert("Please select a temperature unit to convert from.");
    }
}