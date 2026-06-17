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
  if (operator === "*") return mul(firstNum, secondNum);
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
  const result = operate(operator, firstNum, secondNum);

  // Clear button to reset calculator
  if (button.classList.contains("clear-btn")) {
    displayText.value = "0";
    firstNum = "";
    secondNum = "";
    operator = "";
    result = "";
    return;
  }

  // Equals button to perform calculation
  if (button.classList.contains("equals")) {
    if (firstNum !== "" && operator !== "" && secondNum !== "") {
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
      displayText.value = isNaN(result) ? result : +Number(result).toFixed(9);
      isResultDisplayed = true; 

      firstNum = result.toString();
      secondNum = "";
    }
    firstNum = displayText.value;
    operator = buttonValue;
    return;
  }

  // Number buttons to build firstNum or secondNum
  if (operator === "") {
    if (buttonValue === "." && displayText.value.includes(".")) return;
    if (buttonValue === "0" && displayText.value === "0") return;

    displayText.value = displayText.value === "0" && buttonValue !== "." ? buttonValue : displayText.value + buttonValue;
  } else {
    if (secondNum === "") {
      displayText.value = buttonValue === "." ? "0." : buttonValue;
    } else {
      if (buttonValue === "." && secondNum.includes(".")) return;

      displayText.value = buttonValue !== "." && displayText.value === "0" ? buttonValue : displayText.value + buttonValue;
    }

    secondNum = displayText.value;
  }

  // Prevent user to add number after result is displayed without pressing an operator
  if (isResultDisplayed) {
    if (operator === "") {
      firstNum = "";
      secondNum = "";
      displayText.value = buttonValue === "." ? "0." : buttonValue;
    }
    isResultDisplayed = false;
  }
}

// Event listener for button clicks
buttonsContainer.addEventListener("click", handleButtonClick);
