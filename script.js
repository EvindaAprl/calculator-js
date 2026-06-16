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
  if (Number(b) === 0) return "Error: Tidak bisa bagi 0";
  return Number(a) / Number(b);
}

// Operate Function
function operate(operator, firstNum, secondNum) {
  switch (operator) {
    case "+":
      return add(firstNum, secondNum);
    case "-":
      return sub(firstNum, secondNum);
    case "*":
      return mul(firstNum, secondNum);
    case "/":
      return div(firstNum, secondNum);
    default:
      return "Error: Invalid operator";
  }
}

const displayText = document.querySelector(".display");
const buttonsContainer = document.querySelector(".buttons");

let firstNum = "";
let secondNum = "";
let operator = "";

function handleButtonClick(event) {
  if (!event.target.matches("button")) return;

  const button = event.target;
  const buttonValue = button.textContent;

  // Clear button to reset calculator
  if (button.classList.contains("clear-btn")) {
    displayText.value = "0";
    firstNum = "";
    secondNum = "";
    operator = "";
    return;
  }

  // Equals button to perform calculation
  if (button.classList.contains("btn-equals")) {
    if (firstNum !== "" && operator !== "" && secondNum !== "") {
      const result = operate(operator, firstNum, secondNum);
      displayText.value = result;

      firstNum = result.toString();
      secondNum = "";
      operator = "";
    }
    return;
  }

  // Operator buttons to set the operator and prepare for second number input
  if (button.classList.contains("operator")) {
    firstNum = displayText.value;
    operator = buttonValue;
    return;
  }

  // Number buttons to build firstNum or secondNum
  if (operator === "") {
    if (buttonValue === "." && displayText.value.includes(".")) return;

    displayText.value = displayText.value === "0" && buttonValue !== "." ? buttonValue : displayText.value + buttonValue;
  } else {
    if (secondNum === "") {
      displayText.value = buttonValue === "." ? "0." : buttonValue;
    } else {
      if (buttonValue === "." && secondNum.includes(".")) return;
      displayText.value = displayText.value + buttonValue;
    }

    secondNum = displayText.value;
  }
}

// Event listener for button clicks
buttonsContainer.addEventListener("click", handleButtonClick);
