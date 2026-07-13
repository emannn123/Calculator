
const screen = document.querySelector("input");
const buttons = document.querySelectorAll(".button");

let firstNumber = "";
let secondNumber = "";
let operator = "";

// Show value on calculator screen
function showScreen(value) {
  screen.value = value;
}

// Clear calculator
function clearCalculator() {
  firstNumber = "";
  secondNumber = "";
  operator = "";
  showScreen("");
}

// Calculate answer
function calculateAnswer() {
  const number1 = Number(firstNumber);
  const number2 = Number(secondNumber);

  let answer;

  if (operator === "+") {
    answer = number1 + number2;
  } else if (operator === "-") {
    answer = number1 - number2;
  } else if (operator === "×") {
    answer = number1 * number2;
  } else if (operator === "÷") {
    if (number2 === 0) {
      showScreen("Error");
      firstNumber = "";
      secondNumber = "";
      operator = "";
      return;
    }

    answer = number1 / number2;
  }

  showScreen(answer);

  // Save answer for next calculation
  firstNumber = answer.toString();
  secondNumber = "";
  operator = "";
}

// Run code when any calculator button is clicked
buttons.forEach(function (button) {
  button.addEventListener("click", function () {
    const value = button.innerText;

    // Clear button
    if (value === "C") {
      clearCalculator();
      return;
    }

    // Backspace button
    if (value === "←") {
      if (operator === "") {
        firstNumber = firstNumber.slice(0, -1);
        showScreen(firstNumber || "0");
      } else {
        secondNumber = secondNumber.slice(0, -1);

        if (secondNumber === "") {
          showScreen(firstNumber + " " + operator);
        } else {
          showScreen(firstNumber + " " + operator + " " + secondNumber);
        }
      }
      return;
    }

    // Number buttons
    if (value >= "0" && value <= "9") {
      if (operator === "") {
        firstNumber = firstNumber + value;
        showScreen(firstNumber);
      } else {
        secondNumber = secondNumber + value;
        showScreen(firstNumber + " " + operator + " " + secondNumber);
      }
      return;
    }

    // Operator buttons
    if (value === "+" || value === "-" || value === "×" || value === "÷") {
      if (firstNumber !== "") {
        operator = value;
        showScreen(firstNumber + " " + operator);
      }
      return;
    }

    // Equal button
    if (value === "=") {
      if (firstNumber !== "" && secondNumber !== "" && operator !== "") {
        calculateAnswer();
      }
    }
  });
});
