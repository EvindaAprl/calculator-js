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

// Test Functions in Console
console.log(add(5, 3));
console.log(sub(7, 3));
console.log(mul(2, 3));
console.log(div(6, 3));
console.log(div(5, 0)); // Test division by zero
