let a = 12,
  b = 24;

function operation(var1 = 12, var2) {
  console.log((var1 + (var2 * var2) / var1) * var2);
}

// operation(a, b);
// operation(1023, 8);

operation(2);
