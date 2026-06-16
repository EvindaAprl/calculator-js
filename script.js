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

// User Input in Console
const num1 = prompt("Masukkan angka pertama:");
const num2 = prompt("Masukkan angka kedua:");

// Perform Operations
const sum = add(num1, num2);
const difference = sub(num1, num2);
const product = mul(num1, num2);
const quotient = div(num1, num2);

// Display Results
alert(`Hasil Penjumlahan: ${sum}`);
alert(`Hasil Pengurangan: ${difference}`);
alert(`Hasil Perkalian: ${product}`);
alert(`Hasil Pembagian: ${quotient}`);
