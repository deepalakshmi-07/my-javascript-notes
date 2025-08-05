// value and references

let a = {
  name: "Rajini",
  age: 23,
};

b = a;

// b.age = 45;
// console.log(a, b);

b = {
  name: "ramu",
  age: 34,
};

console.log(a, b);

const c = {
  name: "Suriya",
  age: 13,
};

// c = {};
// the above code gives error
// this gives error because we cannot reassign new object with the const keyword in the object

// but still we can modify the properties of the object

c.name = "shiva";
console.log(c);

// ----garbage collection
// is done by assigning null

let d = {
  name: "Suriya",
  age: 13,
};

console.log(d);
d = null;
console.log(d);
