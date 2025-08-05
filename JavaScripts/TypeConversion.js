//Type conversion

let age1 = 23;
console.log(age1);
console.log(typeof age1); // implicit type conversion from string to int

console.log("12" / "2");
console.log("12" - "2");
console.log("12" * "2"); // implicit type conversion work only for certain operators
console.log("12" + "2"); // for this it assumes as string concatination

// Explicit Type conversion
let age = 23;
console.log(age);
console.log(typeof age);
age = String(age);
console.log(typeof age);

isAdult = true;
console.log(typeof isAdult);
isAdult = String(isAdult);
console.log(isAdult);

//Number conversion
let dob = "23";
console.log(typeof dob);
dob = Number(dob);
console.log(typeof dob);
console.log(dob);

let dob1 = true;
console.log(typeof dob1);
dob1 = Number(dob1);
console.log(typeof dob1);
console.log(dob1);

let dob12 = "true";
console.log(typeof dob12);
dob12 = Number(dob12);
console.log(typeof dob12);
console.log(dob12); // gives output as NaN

let dob123 = null;
console.log(typeof dob123);
dob123 = Number(dob123);
console.log(typeof dob123);
console.log(dob123); //gives o/p 0

let dob1234 = undefined;
console.log(typeof dob1234);
dob1234 = Number(dob1234);
console.log(typeof dob1234);
console.log(dob1234);

// converting to Boolean

let x = 0;
let y = 989;
let z = -345;

x = Boolean(x);
y = Boolean(y);
z = Boolean(z);

console.log(x); // only for 0 it will give false otherwise it is true
console.log(y);
console.log(z);

// from string to boolean

let s = "true";
let t = "false";
let u = " ";
let v = ""; // only the empty string which has no value even the space is gives false , otherwise it gives o/p as true;

s = Boolean(s);
t = Boolean(t);
u = Boolean(u);
v = Boolean(v);

console.log(s);
console.log(t);
console.log(u);
console.log(v);
