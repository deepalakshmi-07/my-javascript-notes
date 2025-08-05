// objects in javascrit
let engineOptions = "petrol, diesel";

let car = {
  name: "Nexon",
  brand: "Tata",
  "drive Train": engineOptions + ", ev",
  price: 15,
  // function in object
  onRoadPrice(price) {
    return this.price + 2;
  },
};

console.log(car);

// add new element
car["Modal year"] = 2024;
car["price"] = 18; // change existing
car.owner = "Deepa";
delete car.owner;

console.log(car);

console.log(car.onRoadPrice());

/// in operator for objects

let user = {
  name: "kamal",
  age: "23",
};

console.log("dob" in user); //1. used to check if the property is there in object
console.log("age" in user);

// in operator is also user to loop each property in the oobject

for (key in user) {
  console.log(key);
}
for (key in user) {
  console.log(user[key]);
}
for (key in user) {
  console.log(key + "-" + user[key]);
}
