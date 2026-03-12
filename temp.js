const convertBtn = document.querySelector('button');
const reseultDisplay = document.getElementById('resultDisplay');

convertBtn.addEventListener('click', function() {
    console.log("Temp listener called");
    const inputElement = document.querySelector('#celsiusInput');

    let celsius = parseFloat(inputElement.value);

    if (isNaN(celsius)) {
        reseultDisplay.textContent = "Please enter a balid number!";

        reseultDisplay.className = 'error';
        return;
    }
    let fahrenheit = (celsius * 9 / 5) + 32;

    reseultDisplay.textContent = `${celsius}°C is equal to ${fahrenheit.toFixed(1)}°F`;
    reseultDisplay.classList = 'success';
});

document.getElementById('celsiusInput').addEventListener('keydown', function (e) {
    if (e.key === 'Enter') convertBtn.click();
});