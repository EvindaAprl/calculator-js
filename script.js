// Add Function
function add(a, b) {
  return Number(a) + Number(b);
}

// Subtract Function
function sub(a, b) {
  return Number(a) - Number(b);
}

// Multiply Function
function mul(a, b) {
  return Number(a) * Number(b);
}

// Divide Function
function div(a, b) {
  if (Number(b) === 0) return "Cannot divide by Zero";
  return Number(a) / Number(b);
}

// Operate Function
function operate(operator, firstNum, secondNum) {
  if (operator === "+") return add(firstNum, secondNum);
  if (operator === "-") return sub(firstNum, secondNum);
  if (operator === "x") return mul(firstNum, secondNum);
  if (operator === "/") return div(firstNum, secondNum);
  return "Invalid operator";
}

const displayText = document.querySelector(".display");
const buttonsContainer = document.querySelector(".buttons");

let firstNum = "";
let secondNum = "";
let operator = "";
let isResultDisplayed = false;

function handleButtonClick(event) {
  if (!event.target.matches("button")) return;

  const button = event.target;
  const buttonValue = button.textContent;

  // Clear button to reset calculator
  if (button.classList.contains("clear-btn")) {
    firstNum = "";
    secondNum = "";
    operator = "";
    isResultDisplayed = false;
    displayText.value = "0";
    return;
  }

  // Backspace button to remove last character from display
  if (button.classList.contains("back-btn")) {
    if (operator !== "" && secondNum === "") return;

    if (displayText.value.length > 1 && !isNaN(displayText.value)) {
      displayText.value = displayText.value.slice(0, -1);
    } else {
      displayText.value = "0";
    }

    if (operator === "") {
      firstNum = displayText.value;
    } else {
      secondNum = displayText.value;
    }
    return;
  }

  // Equals button to perform calculation
  if (button.classList.contains("equals")) {
    if (firstNum !== "" && operator !== "" && secondNum !== "") {
      const result = operate(operator, firstNum, secondNum);
      displayText.value = isNaN(result) ? result : +Number(result).toFixed(9);
      isResultDisplayed = true;

      firstNum = result.toString();
      secondNum = "";
      operator = "";
    }
    return;
  }

  // Operator buttons to set the operator and prepare for second number input
  if (button.classList.contains("operator")) {
    if (secondNum !== "") {
      const result = operate(operator, firstNum, secondNum);
      displayText.value = isNaN(result) ? result : +Number(result).toFixed(9);
      isResultDisplayed = true;
      secondNum = "";
    }
    firstNum = displayText.value;
    operator = buttonValue;
    isResultDisplayed = false;
    return;
  }

  // Prevent user to add number after result is displayed
  if (isResultDisplayed) {
    firstNum = "";
    secondNum = "";
    operator = "";
    isResultDisplayed = false;
    displayText.value = "0";
  }

  // Prevent multiple decimal points in a number
  if (buttonValue === "." && displayText.value.includes(".")) return;

  // Number buttons to build firstNum or secondNum
  if (operator === "") {
    if (buttonValue === "0" && displayText.value === "0") return;

    displayText.value = displayText.value === "0" && buttonValue !== "." ? buttonValue : displayText.value + buttonValue;
    firstNum = displayText.value;
  } else {
    if (secondNum === "") {
      displayText.value = buttonValue === "." ? "0." : buttonValue;
    } else {
      displayText.value = buttonValue !== "." && displayText.value === "0" ? buttonValue : displayText.value + buttonValue;
    }

    secondNum = displayText.value;
  }
}

// Event listener for button clicks
buttonsContainer.addEventListener("click", handleButtonClick);

// Event listener for keyboard input
document.addEventListener("keydown", (e) => document.querySelector(`button[data-key="${e.key}" i]`)?.click());
