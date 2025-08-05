// comparisons alwarys returns boolean type

let a = "goms";
let b = "code io";
console.log(a > b);

a = "goms";
b = "goma";
console.log(a > b);

a = "goms";
b = "Goma";
console.log(a > b);

a = "goms";
b = "Gom";
console.log(a > b);

//null and undefined

console.log(null == undefined); // there is rule this should be true

console.log(null < 0);
console.log(null > 0);
console.log(null == 0); //gives false

console.log(null <= 0);
console.log(null >= 0);

// for undefined
console.log(undefined < 0);
console.log(undefined > 0);
console.log(undefined == 0);

console.log(undefined <= 0);
console.log(undefined >= 0);

// null when converted to number gives 0
// undefined converted to number gives NaN
