// constructor in javascript

function User(a) {
  (this.name = a),
    (this.age = function () {
      return 23;
    });
}

let student1 = new User("goms"); // object
console.log(student1);
console.log(student1.age());

let student2 = new User("shiva"); // 2nd object
console.log(student2.name);

// trivia question
function Operation() {
  this.digit1 = 2;
  this.digit2 = 3;
  this.add = function (x) {
    return this.digit1 + this.digit2 + x;
  };
}

let summation = new Operation();
console.log(summation.add(5));
