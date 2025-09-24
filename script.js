const secretNumber = Math.floor(Math.random() * 1000) + 1;

const input = document.getElementById("guessInput");
const button = document.getElementById("guessButton");
const feedback = document.getElementById("feedback");

const heartLeft = document.getElementById("heartLeft");
const heartRight = document.getElementById("heartRight");

button.addEventListener("click", () => {
  const guess = parseInt(input.value);

  if (isNaN(guess) || guess < 1 || guess > 1000) {
    feedback.textContent = "Por favor, ingresa un número válido entre 1 y 1000.";
    return;
  }

  if (guess === secretNumber) {
    feedback.textContent = "¡Correcto! Los Uniste!!💖";
    unirCorazones();
  } else if (guess < secretNumber) {
    feedback.textContent = "El número secreto es más alto 🔼";
  } else {
    feedback.textContent = "El número secreto es más bajo 🔽";
  }
});

function unirCorazones() {
  heartLeft.style.left = "50%";
  heartLeft.style.transform = "translateX(-100%)";

  heartRight.style.right = "50%";
  heartRight.style.transform = "translateX(100%)";
}
