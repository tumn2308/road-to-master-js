//0. let, const and var are called declared variables (3 biến cơ bản để khai báo biến trong js)
//1. let can redeclare but const cannot (let có thể khai báo lại nhưng const không thể)
let a = 1;
const b = 1;
a = 2;
b = 2;
console.log(a); //2
console.log(b); //Error: Assignment to constant variable.

//2. let and const are block scoped (let và const là block scoped)
{
  let c = 10;
  const d = 20;
  console.log(c, d); //10, 20
}
console.log(c, d); //Error: c and d are not defined

//3. var is not block scoped but function scoped (var không phải block scoped mà là function scoped)
{
  var x = 10;
  console.log(x); //10
}
console.log(x); //10

//4. The global scope is the scope that is not inside any block or function (var có scope global và let có scope block và đây là ví dụ dễ hiểu và dễ bị phỏng vấn nhất)
var z = 10;
{
  var z = 20;
  console.log("Inside block:", z); //20
}
console.log("Global scope:", z); //20

let w = 10;
{
  let w = 20;
  console.log("Inside block:", w); //20
}
console.log("Global scope:", w); //10

//5. In jsx or tsx, never use var, always use let or const (không bao giờ sử dụng var trong jsx hoặc tsx, luôn sử dụng let hoặc const)
//var is function-scoped, not block-scoped so any variable declared with var will leak into the global scope and can cause unexpected variable leakage
