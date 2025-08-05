// logical operators
//   OR , AND , NOT ,  null Coalescing

console.log(12 && 2); // gives the number as output and checks till last
console.log(12 || 0); // gives the number as output and checks for atleat any one number, that is true wihtout zero

// short circuit for OR atleat one is true
console.log(0 || 1 || 12 || 13);

// short circuit for AND is all the numbers are true
console.log(0 && 12 && 13);

// not operator  !

// null coalescing
let age = null;
let current_rage = age ?? 19;

console.log(current_rage);

let age1 = 23;
let current_age = age1 ?? 19;

console.log(current_age);

//ex
console.log(null || 0 || undefined);
