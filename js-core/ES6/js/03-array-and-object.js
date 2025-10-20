//1. Array destructuring is a way to unpack values from an array into separate variables
const numbers = [1, 2, 3, 4, 5];
const [a, b, c, d, e] = numbers;

console.log(a, b, c, d, e); //1 2 3 4 5

//2. Object destructuring is a way to unpack values from an object into separate variables
const person = {
  name: "John",
  age: 20,
  city: "New York",
};
const { name, age, city } = person;

console.log(name, age, city); //John 20 New York
