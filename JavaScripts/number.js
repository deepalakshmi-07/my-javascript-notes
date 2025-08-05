// number datatype

let pi = 3.14;
let prime = 29;

console.log(pi, prime);

console.log(typeof pi);
console.log(typeof prime);

// special numeric value

let infi = Infinity;
let negInfi = -Infinity;
let nan = NaN;

console.log(typeof infi);
console.log(typeof negInfi);
console.log(typeof nan);

//---------------

let temp = NaN + 1;
console.log(temp);

// below one is the only exception gives output as 1
// otherwise the output will be NaN
let temp1 = NaN ** 0;
console.log(temp1);

console.log(2 / 0);
