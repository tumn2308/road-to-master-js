//I. String modifiers

//#1. toUpperCase() is a method that converts a string to uppercase
const str = "hello world";
console.log(str.toUpperCase()); //HELLO WORLD

//#2. toLowerCase() is a method that converts a string to lowercase
const str2 = "HELLO WORLD";
console.log(str2.toLowerCase()); //hello world

//#3. trim() is a method that removes whitespace from the beginning and end of a string
const str3 = "   hello world   ";
console.log(str3.trim()); //hello world

//#4. replace() and replaceAll() are methods that replace a substring with another substring
//replace() can only replace the first occurrence of the substring
const str4 = "hello world hello world";
console.log(str4.replace("world", "javascript")); //hello javascript hello world

//replaceAll() can replace all occurrences of the substring
const str41 = "hello world hello world";
console.log(str41.replaceAll("world", "javascript")); //hello javascript hello javascript

//#5. substring() is a method that returns a new string with a portion of the original string
const str5 = "hello world";
console.log(str5.substring(0, 5)); //hello

//#6. slice() is a method that returns a new string with a portion of the original string
const str6 = "hello world";
console.log(str6.slice(0, 5)); //hello

//2. Split and Join
const text = "apple banana mango";
const words = text.split(" "); // ["apple", "banana", "mango"]
const combined = words.join(", "); // "apple, banana, mango"
console.log(words);
console.log(combined);

//3. Reverse a string
const str7 = "hello";
const reversed = str7.split("").reverse().join("");
console.log(reversed); // "olleh"

//4. Check or Search in String
//#1. includes() is a method that checks if a substring is present in a string
const str8 = "hello world";
console.log(str8.includes(" world")); // true
console.log(str8.includes(" ld")); // false

//#2. indexOf() is a method that returns the index of the first occurrence of a substring in a string
const str9 = "hello world";
console.log(str9.indexOf("l")); // 2
console.log(str9.indexOf("z")); // -1

//#3. startsWith() is a method that checks if a string starts with a substring
const str10 = "hello world";
console.log(str10.startsWith("hel")); // true
console.log(str10.startsWith("lo")); // false
console.log(str10.startsWith("world")); // false

//#4. endsWith() is a method that checks if a string ends with a substring
const str11 = "hello world";
console.log(str11.endsWith("ld")); // true
console.log(str11.endsWith("w")); // false
console.log(str11.endsWith("hello")); // false

//II. Array modifiers'
//1. Adding and removing elements
let arr = [2, 3];
//#1. push() is a method that adds a new element to the end of an array
//Add - End
arr.push(4);
console.log(arr); // [2, 3, 4]
//#2. pop() is a method that removes the last element from an array
//Remove - End
arr.pop();
console.log(arr); // [2, 3]
//#3. unshift() is a method that adds a new element to the beginning of an array
//Add - Start
arr.unshift(1);
console.log(arr); // [1, 2, 3]
//#4. shift() is a method that removes the first element from an array
//Remove - Start
arr.shift();
console.log(arr); // [2, 3]

//2. Modify/Extract/Combine
const arr1 = [1, 2, 3];
//#1. concat() is a method that joins two or more arrays into a single array
const arr2 = arr1.concat([4, 5, 6]);
console.log(arr2); // [1, 2, 3, 4, 5, 6]
//#2. slice() is a method that returns a new array with a portion of the original array
const arr3 = arr1.slice(0, 2);
console.log(arr3); // [1, 2]
//#3. splice() is a method that adds/removes elements from an array
const arr4 = arr1.splice(1, 1, 9); //splice(startIndex, deleteCount, item1, item2, ...)
console.log("remove: ", arr4); // 2
console.log(arr1); // [1, 9, 3]

//3. Transform Arrays
//#1. map() is a method that creates a new array with the results of calling a function on each element of the original array
const arr5 = [1, 2, 3];
const arr6 = arr5.map((item) => item * 2);
console.log("map: ", arr6); // [2, 4, 6]
//#2. filter() is a method that creates a new array with all elements that pass the test implemented by the provided function
const arr7 = arr5.filter((item) => item > 2);
console.log("filter: ", arr7); // [3]
//#3. reduce() is a method that executes a reducer function on each element of the array, resulting in a single output value
const arr8 = arr5.reduce(
  (accumulator, currentValue) => accumulator + currentValue,
  0
);
console.log("reduce: ", arr8); // 6

//#4. forEach(fn)
arr5.forEach((item) => console.log(item)); // 1 2 3

//#5. sort() is a method that sorts the elements of an array in place and returns the sorted array
const arr9 = arr5.sort((a, b) => a - b);
console.log("sort: ", arr9); // [1, 2, 3]

//#6. reverse() is a method that reverses the elements of an array in place and returns the reversed array
const arr10 = arr5.reverse();
console.log("reverse: ", arr10); // [3, 2, 1]

//#7. find() is a method that returns the value of the first element in the array that satisfies the provided testing function
const arr11 = arr5.find((item) => item > 2);
console.log("find: ", arr11); // 3
