//BigInt

// 2^53 -1 = 9007199254740991

let limit = 9007199254740991;

console.log(limit + 1); // crt o/p -> 9007199254740992
console.log(limit + 2); // gives odd numbers wrongly-->9007199254740992
console.log(limit + 3); // crt o/p -> 9007199254740994

let limit1 = 9007199254740991n;

console.log(limit1 + 1n);
console.log(limit1 + 2n);
console.log(limit1 + 3n);
// using bigInt gives crtly

console.log(typeof limit1);

let big_number = 12345678910354637338n + 2025n;
console.log(big_number);
console.log(typeof big_number);
