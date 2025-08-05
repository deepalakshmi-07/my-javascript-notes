// arrays in javascript
// each element in the array can be of different datatypes

// 3 types of array declaration

let fruits = new Array(); // 1st method
fruits = ["mango", "orange"];

let vegetables = [];
vegetables = ["carrot", "beetroot"]; // 2nd

let junkfood = ["french fries", "chips", null, undefined, true, 23]; // 3rd

console.log(typeof fruits, typeof vegetables, typeof junkfood);
// array belongs to object datatype

console.log(fruits, vegetables, junkfood);

// 0 based indexing
console.log(vegetables[0]);

// we can store function , object , string,number , undefined, null all in one array

let stationaries = [
  "pencil",
  { box1: "pen", num: 2 },
  function add(a, b) {
    return a + b;
  },
  "chalk piece",
  "eraser",
];
console.log(stationaries[1].box1);
console.log(stationaries[2](2, 5));

// array manipulation has 2 methods

stationaries[6] = 24; // 1st method
console.log(stationaries[6]);

// 2nd method
stationaries.push("whitener"); // adds in the last
stationaries.unshift("sketches"); // adds at the first
console.log(stationaries);

// to remove element
console.log(stationaries.pop()); // removes the last element
console.log(stationaries.shift()); // removes the first element
console.log(stationaries);

// iterate each element in the array

for (item of stationaries) {
  console.log(item);
}

// it can also be iterated through in , but it returns the index
for (item in stationaries) {
  console.log(stationaries[item]);
}

// in operator is not efficient for iterating the array

console.log(stationaries.length);
