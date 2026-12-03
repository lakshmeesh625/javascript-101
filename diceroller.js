function rollDice() {
    const diceCount = Number(document.getElementById('diceCount').value);
    let diceScores = document.getElementById('diceScores');
    let diceImages = document.getElementById('diceImages');

    let values = [];
    let images = [];

    for (let i = 0; i < diceCount; i++) {
        let randomNumber = Math.floor(Math.random() * 6) + 1;
        values.push(randomNumber);
        images.push(`<img src="dice_images/dice${randomNumber}.png" alt="Dice ${randomNumber}">`);
    }

    diceScores.innerHTML = `You rolled: ${values.join(', ')}`;
    diceImages.innerHTML = images.join(' ');
}

