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

let firstNum;
let secondNum;
let operator;

// Operate Function
function operate(operator, firstNum, secondNum) {
  return sub(firstNum, secondNum);
}

let result = operate("-", 5, 3);
console.log(result);
