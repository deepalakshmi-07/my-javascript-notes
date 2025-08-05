// sets  --> unique elements
// does not allow duplicates

let set = new Set();
console.log(set);
console.log(typeof set); // object

// inserting elements
set.add("code io").add("logic io").add("freecodeCamp").add("code io");

console.log(set);

set.add(12); // allows any datatype
