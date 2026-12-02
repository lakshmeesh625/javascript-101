let max = 100;
let min = 50;
let number = Math.floor(Math.random() * (max - min + 1)) + min;
let attempts = 0;
let running = true;
let guess;

while (running) {
    guess = Number(prompt(`Guess a number between ${min} and ${max}:`));
    if (isNaN(guess)) {
        alert("Please enter a valid number.");
        continue;
    }

    else if (guess < min || guess > max) {
        alert(`Your guess is out of bounds. Please guess a number between ${min} and ${max}.`);
        continue;
    }

    else {
        attempts++;
        if (guess < number) {
            alert("Too low! Try again.");
        }
        else if (guess > number) {
            alert("Too high! Try again.");
        }
        else {
            alert(`Congratulations! You've guessed the number ${number} in ${attempts} attempts.`);
            running = false;
        }
    }
}