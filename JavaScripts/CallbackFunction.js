// call back function
let add = (c, d) => c + d;

function sub(u, v) {
  return u - v;
}

function operation(op, x, y) {
  return op(x, y);
}

console.log(operation(add, 4, 2));
console.log(operation(sub, 4, 2));
