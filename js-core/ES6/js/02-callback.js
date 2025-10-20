//0. Callback is a function that is passed as an argument to another function (hàm callback là một hàm được truyền vào làm tham số cho một hàm khác)
function greet(name, callback) {
  console.log(`Hello ${name}`);
  callback();
}

function greet2() {
  console.log("Hello World");
}

greet("John", greet2);

//arrow function is a callback that is defined using the arrow operator =>
const greet3 = (name) => {
  console.log(`Hello ${name}`);
};

greet("John", greet3); //Hello John //Hello undefined because name is not passed
