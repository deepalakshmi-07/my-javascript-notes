// Map and sets --> dataypes  or Data Structure

// same like objects but slight difference

// both objects and maps store with key - value pairs
// in objects key should be in string, But in Maps it can store any datatype

let map = new Map();
console.log(map);
console.log(typeof map); // object type

// inserting data in map
map.set(1, "code io");
map.set(2, "logic io").set(3, "freecodeCamp");
console.log(map);

// to access the value of the specific key

console.log(map.get(2));

// to check if there is key value
console.log(map.has(4)); // returns false
console.log(map.has(3)); // returns true

// to remove element
// map.delete(2);
// console.log(map);

// delete the entire map
// map.clear();
// console.log(map);

// to know the length of map
console.log(map.size);

//---
// iterating map

let clothes = new Map();
clothes.set("jean", 456).set("shirt", 500).set(3, 1000);

// returns the keys in the map
for (key of clothes.keys()) {
  console.log(key);
}

// returns the values in the map
for (key of clothes.values()) {
  console.log(key);
}

// returns entrie map
for (key of clothes) {
  console.log(key);
}
