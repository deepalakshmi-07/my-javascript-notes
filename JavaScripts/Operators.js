// unary operator

let x = 1;
x = -x;
console.log(x);

// + is used for string concatenation

let a = "12";
let b = "6";

let sum = a + b;
console.log(sum); //it concatenates as 126

a = "23";
b = "2";

sum = Number(a) + Number(b);
console.log(sum); // crt output as 25
// there is alternative for the above explicit type conversion

a = "23";
b = "3";
sum = +a + +b;
console.log(sum); //crt o/p as 26

// assignment operator

//let s=t=u = 12;  this line and below is same
let s = (t = u = 12);

// this is called chaining assignment
console.log(s, t, u);

// Modify in place

let y = 12;
y += 2;
console.log(y);

// Increment // Decrement
let z = 12;
console.log(z++);

z = 30;
console.log(z--);
console.log(z);
// post increment and decrement gives same value first then does the operation after that

// PRE INCREMENt DECREMENT
z = 12;
console.log(++z);

z = 30;
console.log(--z);
console.log(z);

//example question

let v = 12;
let w = 13;

let c = ++v + w--;
console.log(c);
