// import { drizzle } from "drizzle-orm/neon-http";
// import { neon } from "@neondatabase/serverless";
// import { nanoid } from "nanoid";
// import { config } from "dotenv";

// // Load environment variables
// config({ path: ".env.local" });
// import {
//   user,
//   language,
//   topic,
//   exercise,
//   submission,
//   user_progress,
//   theory_article,
//   reading_progress,
//   user_stats,
// } from "./schema";

// // Initialize database connection
// const sql = neon(process.env.DATABASE_URL!);
// const db = drizzle(sql);

// async function seedDatabase() {
//   console.log("🌱 Starting database seed...\n");

//   try {
//     // ============================================
//     // 1. CREATE USERS
//     // ============================================
//     console.log("👤 Creating users...");

//     const users = [
//       {
//         id: nanoid(),
//         firstName: "John",
//         lastName: "Doe",
//         name: "John Doe",
//         email: `john-${Date.now()}@example.com`,
//         password: "$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj4J/8.8.8.8", // "password123"
//         emailVerified: true,
//         image: "https://i.pravatar.cc/150?img=1",
//         role: "user" as const,
//         plan: "free" as const,
//         isActive: true,
//         createdAt: new Date(),
//         updatedAt: new Date(),
//       },
//       {
//         id: nanoid(),
//         firstName: "Jane",
//         lastName: "Smith",
//         name: "Jane Smith",
//         email: `jane-${Date.now()}@example.com`,
//         password: "$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj4J/8.8.8.8", // "password123"
//         emailVerified: true,
//         image: "https://i.pravatar.cc/150?img=2",
//         role: "user" as const,
//         plan: "pro" as const,
//         createdAt: new Date(),
//         updatedAt: new Date(),
//       },
//       {
//         id: nanoid(),
//         name: "Bob Johnson",
//         email: `bob-${Date.now()}@example.com`,
//         emailVerified: true,
//         image: "https://i.pravatar.cc/150?img=3",
//         role: "admin" as const,
//         plan: "admin" as const,
//         createdAt: new Date(),
//         updatedAt: new Date(),
//       },
//     ];

//     try {
//       await db.insert(user).values(users);
//       console.log(`✅ Created ${users.length} users\n`);
//     } catch (error) {
//       console.log(`⚠️  Users may already exist, skipping user creation\n`);
//     }

//     // ============================================
//     // 2. CREATE PROGRAMMING LANGUAGES
//     // ============================================
//     console.log("💻 Creating programming languages...");

//     const languages = [
//       {
//         id: nanoid(),
//         name: "JavaScript",
//         type: "javascript" as const,
//         version: "ES2023",
//         description: "The programming language of the web",
//         icon: "🟨",
//         color: "#F7DF1E",
//         isActive: true,
//         createdAt: new Date(),
//         updatedAt: new Date(),
//       },
//       {
//         id: nanoid(),
//         name: "TypeScript",
//         type: "typescript" as const,
//         version: "5.0",
//         description: "JavaScript with static type definitions",
//         icon: "🔷",
//         color: "#3178C6",
//         isActive: true,
//         createdAt: new Date(),
//         updatedAt: new Date(),
//       },
//       {
//         id: nanoid(),
//         name: "Python",
//         type: "python" as const,
//         version: "3.11",
//         description: "A high-level programming language",
//         icon: "🐍",
//         color: "#3776AB",
//         isActive: true,
//         createdAt: new Date(),
//         updatedAt: new Date(),
//       },
//       {
//         id: nanoid(),
//         name: "Java",
//         type: "java" as const,
//         version: "17",
//         description: "A class-based, object-oriented programming language",
//         icon: "☕",
//         color: "#ED8B00",
//         isActive: true,
//         createdAt: new Date(),
//         updatedAt: new Date(),
//       },
//     ];

//     try {
//       await db.insert(language).values(languages);
//       console.log(`✅ Created ${languages.length} languages\n`);
//     } catch (error) {
//       console.log(
//         `⚠️  Languages may already exist, skipping language creation\n`
//       );
//     }

//     // ============================================
//     // 3. CREATE TOPICS
//     // ============================================
//     console.log("📚 Creating topics...");

//     const topics = [
//       {
//         id: nanoid(),
//         name: "Variables & Data Types",
//         slug: "variables-data-types",
//         description:
//           "Learn about variables, constants, and different data types",
//         icon: "📝",
//         color: "#3B82F6",
//         parentId: null,
//         isActive: true,
//         createdAt: new Date(),
//         updatedAt: new Date(),
//       },
//       {
//         id: nanoid(),
//         name: "Functions",
//         slug: "functions",
//         description:
//           "Master function declaration, parameters, and return values",
//         icon: "⚙️",
//         color: "#10B981",
//         parentId: null,
//         isActive: true,
//         createdAt: new Date(),
//         updatedAt: new Date(),
//       },
//       {
//         id: nanoid(),
//         name: "Arrays & Objects",
//         slug: "arrays-objects",
//         description: "Work with arrays, objects, and their methods",
//         icon: "📦",
//         color: "#F59E0B",
//         parentId: null,
//         isActive: true,
//         createdAt: new Date(),
//         updatedAt: new Date(),
//       },
//       {
//         id: nanoid(),
//         name: "Control Flow",
//         slug: "control-flow",
//         description: "If statements, loops, and conditional logic",
//         icon: "🔄",
//         color: "#EF4444",
//         parentId: null,
//         isActive: true,
//         createdAt: new Date(),
//         updatedAt: new Date(),
//       },
//       {
//         id: nanoid(),
//         name: "ES6+ Features",
//         slug: "es6-features",
//         description:
//           "Modern JavaScript features like arrow functions, destructuring",
//         icon: "✨",
//         color: "#8B5CF6",
//         parentId: null,
//         isActive: true,
//         createdAt: new Date(),
//         updatedAt: new Date(),
//       },
//     ];

//     try {
//       await db.insert(topic).values(topics);
//       console.log(`✅ Created ${topics.length} topics\n`);
//     } catch (error) {
//       console.log(`⚠️  Topics may already exist, skipping topic creation\n`);
//     }

//     // ============================================
//     // 4. CREATE EXERCISES
//     // ============================================
//     console.log("🎯 Creating exercises...");

//     const exercises = [
//       {
//         id: nanoid(),
//         title: "Hello World Function",
//         slug: "hello-world-function",
//         description: "Create a function that returns 'Hello, World!'",
//         instructions:
//           "Write a function called 'greet' that returns the string 'Hello, World!'",
//         languageId: languages[0].id, // JavaScript
//         topicId: topics[1].id, // Functions
//         type: "practice" as const,
//         difficulty: "beginner" as const,
//         points: 10,
//         timeLimit: 5,
//         starterCode: "function greet() {\n  // Your code here\n}",
//         solution: "function greet() {\n  return 'Hello, World!';\n}",
//         testCases: [
//           {
//             input: "greet()",
//             expectedOutput: "Hello, World!",
//             description: "Function should return the greeting message",
//           },
//         ],
//         hints: [
//           "Use the 'return' keyword to return a value",
//           "Make sure to return the exact string 'Hello, World!'",
//         ],
//         isActive: true,
//         createdAt: new Date(),
//         updatedAt: new Date(),
//       },
//       {
//         id: nanoid(),
//         title: "Array Sum",
//         slug: "array-sum",
//         description: "Calculate the sum of all numbers in an array",
//         instructions:
//           "Write a function called 'sumArray' that takes an array of numbers and returns their sum",
//         languageId: languages[0].id, // JavaScript
//         topicId: topics[2].id, // Arrays & Objects
//         type: "practice" as const,
//         difficulty: "beginner" as const,
//         points: 15,
//         timeLimit: 10,
//         starterCode: "function sumArray(numbers) {\n  // Your code here\n}",
//         solution:
//           "function sumArray(numbers) {\n  return numbers.reduce((sum, num) => sum + num, 0);\n}",
//         testCases: [
//           {
//             input: "sumArray([1, 2, 3, 4])",
//             expectedOutput: 10,
//             description: "Sum of [1, 2, 3, 4] should be 10",
//           },
//           {
//             input: "sumArray([5, -3, 8])",
//             expectedOutput: 10,
//             description: "Sum of [5, -3, 8] should be 10",
//           },
//           {
//             input: "sumArray([])",
//             expectedOutput: 0,
//             description: "Sum of empty array should be 0",
//           },
//         ],
//         hints: [
//           "You can use a loop to iterate through the array",
//           "Or use the reduce() method for a more functional approach",
//           "Don't forget to handle the empty array case",
//         ],
//         isActive: true,
//         createdAt: new Date(),
//         updatedAt: new Date(),
//       },
//       {
//         id: nanoid(),
//         title: "Find Maximum Number",
//         slug: "find-maximum-number",
//         description: "Find the largest number in an array",
//         instructions:
//           "Write a function called 'findMax' that takes an array of numbers and returns the largest number",
//         languageId: languages[0].id, // JavaScript
//         topicId: topics[2].id, // Arrays & Objects
//         type: "challenge" as const,
//         difficulty: "intermediate" as const,
//         points: 20,
//         timeLimit: 15,
//         starterCode: "function findMax(numbers) {\n  // Your code here\n}",
//         solution:
//           "function findMax(numbers) {\n  return Math.max(...numbers);\n}",
//         testCases: [
//           {
//             input: "findMax([3, 7, 2, 9, 1])",
//             expectedOutput: 9,
//             description: "Maximum of [3, 7, 2, 9, 1] should be 9",
//           },
//           {
//             input: "findMax([-5, -2, -8, -1])",
//             expectedOutput: -1,
//             description: "Maximum of negative numbers should be -1",
//           },
//         ],
//         hints: [
//           "You can use Math.max() with the spread operator",
//           "Or use a loop to compare each number",
//           "Consider edge cases like single-element arrays",
//         ],
//         isActive: true,
//         createdAt: new Date(),
//         updatedAt: new Date(),
//       },
//       {
//         id: nanoid(),
//         title: "Palindrome Checker",
//         slug: "palindrome-checker",
//         description: "Check if a string is a palindrome",
//         instructions:
//           "Write a function called 'isPalindrome' that takes a string and returns true if it's a palindrome, false otherwise",
//         languageId: languages[0].id, // JavaScript
//         topicId: topics[3].id, // Control Flow
//         type: "challenge" as const,
//         difficulty: "intermediate" as const,
//         points: 25,
//         timeLimit: 20,
//         starterCode: "function isPalindrome(str) {\n  // Your code here\n}",
//         solution:
//           "function isPalindrome(str) {\n  const cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, '');\n  return cleaned === cleaned.split('').reverse().join('');\n}",
//         testCases: [
//           {
//             input: "isPalindrome('racecar')",
//             expectedOutput: true,
//             description: "'racecar' should be a palindrome",
//           },
//           {
//             input: "isPalindrome('hello')",
//             expectedOutput: false,
//             description: "'hello' should not be a palindrome",
//           },
//           {
//             input: "isPalindrome('A man a plan a canal Panama')",
//             expectedOutput: true,
//             description: "Should ignore spaces and case",
//           },
//         ],
//         hints: [
//           "Remove spaces and convert to lowercase for comparison",
//           "Compare the string with its reversed version",
//           "Use split(), reverse(), and join() methods",
//         ],
//         isActive: true,
//         createdAt: new Date(),
//         updatedAt: new Date(),
//       },
//       {
//         id: nanoid(),
//         title: "Count Vowels",
//         slug: "count-vowels",
//         description: "Count the number of vowels in a string",
//         instructions:
//           "Write a function called 'countVowels' that takes a string and returns the number of vowels (a, e, i, o, u) in it",
//         languageId: languages[0].id, // JavaScript
//         topicId: topics[0].id, // Variables & Data Types
//         type: "practice" as const,
//         difficulty: "beginner" as const,
//         points: 12,
//         timeLimit: 8,
//         starterCode: "function countVowels(str) {\n  // Your code here\n}",
//         solution:
//           "function countVowels(str) {\n  const vowels = 'aeiouAEIOU';\n  let count = 0;\n  for (let char of str) {\n    if (vowels.includes(char)) {\n      count++;\n    }\n  }\n  return count;\n}",
//         testCases: [
//           {
//             input: "countVowels('hello')",
//             expectedOutput: 2,
//             description: "'hello' has 2 vowels (e, o)",
//           },
//           {
//             input: "countVowels('programming')",
//             expectedOutput: 3,
//             description: "'programming' has 3 vowels (o, a, i)",
//           },
//           {
//             input: "countVowels('xyz')",
//             expectedOutput: 0,
//             description: "'xyz' has no vowels",
//           },
//           {
//             input: "countVowels('AEIOU')",
//             expectedOutput: 5,
//             description: "Should count uppercase vowels too",
//           },
//         ],
//         hints: [
//           "Create a string containing all vowels",
//           "Loop through each character in the input string",
//           "Check if the character is a vowel and increment counter",
//         ],
//         isActive: true,
//         createdAt: new Date(),
//         updatedAt: new Date(),
//       },
//       {
//         id: nanoid(),
//         title: "Reverse String",
//         slug: "reverse-string",
//         description: "Reverse a given string",
//         instructions:
//           "Write a function called 'reverseString' that takes a string and returns the reversed version",
//         languageId: languages[0].id, // JavaScript
//         topicId: topics[2].id, // Arrays & Objects
//         type: "practice" as const,
//         difficulty: "beginner" as const,
//         points: 10,
//         timeLimit: 5,
//         starterCode: "function reverseString(str) {\n  // Your code here\n}",
//         solution:
//           "function reverseString(str) {\n  return str.split('').reverse().join('');\n}",
//         testCases: [
//           {
//             input: "reverseString('hello')",
//             expectedOutput: "olleh",
//             description: "'hello' reversed is 'olleh'",
//           },
//           {
//             input: "reverseString('world')",
//             expectedOutput: "dlrow",
//             description: "'world' reversed is 'dlrow'",
//           },
//           {
//             input: "reverseString('')",
//             expectedOutput: "",
//             description: "Empty string should return empty string",
//           },
//           {
//             input: "reverseString('a')",
//             expectedOutput: "a",
//             description: "Single character should return itself",
//           },
//         ],
//         hints: [
//           "Use split('') to convert string to array",
//           "Use reverse() to reverse the array",
//           "Use join('') to convert back to string",
//         ],
//         isActive: true,
//         createdAt: new Date(),
//         updatedAt: new Date(),
//       },
//       {
//         id: nanoid(),
//         title: "Factorial Calculator",
//         slug: "factorial-calculator",
//         description: "Calculate the factorial of a number",
//         instructions:
//           "Write a function called 'factorial' that takes a number and returns its factorial (n!)",
//         languageId: languages[0].id, // JavaScript
//         topicId: topics[1].id, // Functions
//         type: "practice" as const,
//         difficulty: "beginner" as const,
//         points: 15,
//         timeLimit: 10,
//         starterCode: "function factorial(n) {\n  // Your code here\n}",
//         solution:
//           "function factorial(n) {\n  if (n <= 1) return 1;\n  return n * factorial(n - 1);\n}",
//         testCases: [
//           {
//             input: "factorial(5)",
//             expectedOutput: 120,
//             description: "5! = 5 × 4 × 3 × 2 × 1 = 120",
//           },
//           {
//             input: "factorial(3)",
//             expectedOutput: 6,
//             description: "3! = 3 × 2 × 1 = 6",
//           },
//           {
//             input: "factorial(0)",
//             expectedOutput: 1,
//             description: "0! = 1 by definition",
//           },
//           {
//             input: "factorial(1)",
//             expectedOutput: 1,
//             description: "1! = 1",
//           },
//         ],
//         hints: [
//           "Use recursion or a loop",
//           "Handle the base case (n <= 1)",
//           "Remember that 0! = 1",
//         ],
//         isActive: true,
//         createdAt: new Date(),
//         updatedAt: new Date(),
//       },
//       {
//         id: nanoid(),
//         title: "Find Duplicates",
//         slug: "find-duplicates",
//         description: "Find duplicate elements in an array",
//         instructions:
//           "Write a function called 'findDuplicates' that takes an array and returns an array of duplicate elements",
//         languageId: languages[0].id, // JavaScript
//         topicId: topics[2].id, // Arrays & Objects
//         type: "challenge" as const,
//         difficulty: "intermediate" as const,
//         points: 20,
//         timeLimit: 15,
//         starterCode: "function findDuplicates(arr) {\n  // Your code here\n}",
//         solution:
//           "function findDuplicates(arr) {\n  const seen = new Set();\n  const duplicates = new Set();\n  \n  for (let item of arr) {\n    if (seen.has(item)) {\n      duplicates.add(item);\n    } else {\n      seen.add(item);\n    }\n  }\n  \n  return Array.from(duplicates);\n}",
//         testCases: [
//           {
//             input: "findDuplicates([1, 2, 2, 3, 4, 4, 5])",
//             expectedOutput: [2, 4],
//             description: "Should return [2, 4] as duplicates",
//           },
//           {
//             input: "findDuplicates(['a', 'b', 'a', 'c', 'b'])",
//             expectedOutput: ["a", "b"],
//             description: "Should work with strings too",
//           },
//           {
//             input: "findDuplicates([1, 2, 3, 4, 5])",
//             expectedOutput: [],
//             description: "No duplicates should return empty array",
//           },
//           {
//             input: "findDuplicates([])",
//             expectedOutput: [],
//             description: "Empty array should return empty array",
//           },
//         ],
//         hints: [
//           "Use a Set to track seen elements",
//           "Use another Set to track duplicates",
//           "Convert the duplicates Set back to an array",
//         ],
//         isActive: true,
//         createdAt: new Date(),
//         updatedAt: new Date(),
//       },
//       {
//         id: nanoid(),
//         title: "Two Sum",
//         slug: "two-sum",
//         description: "Find two numbers that add up to a target",
//         instructions:
//           "Write a function called 'twoSum' that takes an array of numbers and a target sum, returns the indices of two numbers that add up to the target",
//         languageId: languages[0].id, // JavaScript
//         topicId: topics[2].id, // Arrays & Objects
//         type: "challenge" as const,
//         difficulty: "intermediate" as const,
//         points: 25,
//         timeLimit: 20,
//         starterCode: "function twoSum(nums, target) {\n  // Your code here\n}",
//         solution:
//           "function twoSum(nums, target) {\n  const map = new Map();\n  \n  for (let i = 0; i < nums.length; i++) {\n    const complement = target - nums[i];\n    if (map.has(complement)) {\n      return [map.get(complement), i];\n    }\n    map.set(nums[i], i);\n  }\n  \n  return [];\n}",
//         testCases: [
//           {
//             input: "twoSum([2, 7, 11, 15], 9)",
//             expectedOutput: [0, 1],
//             description: "nums[0] + nums[1] = 2 + 7 = 9",
//           },
//           {
//             input: "twoSum([3, 2, 4], 6)",
//             expectedOutput: [1, 2],
//             description: "nums[1] + nums[2] = 2 + 4 = 6",
//           },
//           {
//             input: "twoSum([3, 3], 6)",
//             expectedOutput: [0, 1],
//             description: "Same number can be used twice",
//           },
//           {
//             input: "twoSum([1, 2, 3], 7)",
//             expectedOutput: [],
//             description: "No solution should return empty array",
//           },
//         ],
//         hints: [
//           "Use a Map to store numbers and their indices",
//           "For each number, calculate the complement needed",
//           "Check if complement exists in the map",
//         ],
//         isActive: true,
//         createdAt: new Date(),
//         updatedAt: new Date(),
//       },
//       {
//         id: nanoid(),
//         title: "Capitalize Words",
//         slug: "capitalize-words",
//         description: "Capitalize the first letter of each word",
//         instructions:
//           "Write a function called 'capitalizeWords' that takes a string and capitalizes the first letter of each word",
//         languageId: languages[0].id, // JavaScript
//         topicId: topics[0].id, // Variables & Data Types
//         type: "practice" as const,
//         difficulty: "beginner" as const,
//         points: 12,
//         timeLimit: 8,
//         starterCode: "function capitalizeWords(str) {\n  // Your code here\n}",
//         solution:
//           "function capitalizeWords(str) {\n  return str.split(' ').map(word => \n    word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()\n  ).join(' ');\n}",
//         testCases: [
//           {
//             input: "capitalizeWords('hello world')",
//             expectedOutput: "Hello World",
//             description: "Each word should be capitalized",
//           },
//           {
//             input: "capitalizeWords('javascript is awesome')",
//             expectedOutput: "Javascript Is Awesome",
//             description: "All words should be properly capitalized",
//           },
//           {
//             input: "capitalizeWords('a')",
//             expectedOutput: "A",
//             description: "Single character should be capitalized",
//           },
//           {
//             input: "capitalizeWords('')",
//             expectedOutput: "",
//             description: "Empty string should return empty string",
//           },
//         ],
//         hints: [
//           "Split the string into words",
//           "Use map to transform each word",
//           "Capitalize first letter and lowercase the rest",
//         ],
//         isActive: true,
//         createdAt: new Date(),
//         updatedAt: new Date(),
//       },
//       {
//         id: nanoid(),
//         title: "Remove Duplicates",
//         slug: "remove-duplicates",
//         description: "Remove duplicate elements from an array",
//         instructions:
//           "Write a function called 'removeDuplicates' that takes an array and returns a new array with duplicates removed",
//         languageId: languages[0].id, // JavaScript
//         topicId: topics[2].id, // Arrays & Objects
//         type: "practice" as const,
//         difficulty: "beginner" as const,
//         points: 15,
//         timeLimit: 10,
//         starterCode: "function removeDuplicates(arr) {\n  // Your code here\n}",
//         solution:
//           "function removeDuplicates(arr) {\n  return [...new Set(arr)];\n}",
//         testCases: [
//           {
//             input: "removeDuplicates([1, 2, 2, 3, 4, 4, 5])",
//             expectedOutput: [1, 2, 3, 4, 5],
//             description: "Should remove duplicate numbers",
//           },
//           {
//             input: "removeDuplicates(['a', 'b', 'a', 'c', 'b'])",
//             expectedOutput: ["a", "b", "c"],
//             description: "Should work with strings",
//           },
//           {
//             input: "removeDuplicates([1, 1, 1, 1])",
//             expectedOutput: [1],
//             description: "All same elements should return one",
//           },
//           {
//             input: "removeDuplicates([])",
//             expectedOutput: [],
//             description: "Empty array should return empty array",
//           },
//         ],
//         hints: [
//           "Use a Set to automatically remove duplicates",
//           "Convert the Set back to an array",
//           "Use the spread operator for a clean solution",
//         ],
//         isActive: true,
//         createdAt: new Date(),
//         updatedAt: new Date(),
//       },
//       {
//         id: nanoid(),
//         title: "Binary Search",
//         slug: "binary-search",
//         description: "Implement binary search algorithm",
//         instructions:
//           "Write a function called 'binarySearch' that takes a sorted array and a target value, returns the index of the target or -1 if not found",
//         languageId: languages[0].id, // JavaScript
//         topicId: topics[3].id, // Control Flow
//         type: "challenge" as const,
//         difficulty: "advanced" as const,
//         points: 30,
//         timeLimit: 25,
//         starterCode:
//           "function binarySearch(arr, target) {\n  // Your code here\n}",
//         solution:
//           "function binarySearch(arr, target) {\n  let left = 0;\n  let right = arr.length - 1;\n  \n  while (left <= right) {\n    const mid = Math.floor((left + right) / 2);\n    \n    if (arr[mid] === target) {\n      return mid;\n    } else if (arr[mid] < target) {\n      left = mid + 1;\n    } else {\n      right = mid - 1;\n    }\n  }\n  \n  return -1;\n}",
//         testCases: [
//           {
//             input: "binarySearch([1, 2, 3, 4, 5], 3)",
//             expectedOutput: 2,
//             description: "Target 3 is at index 2",
//           },
//           {
//             input: "binarySearch([1, 2, 3, 4, 5], 6)",
//             expectedOutput: -1,
//             description: "Target 6 not found",
//           },
//           {
//             input: "binarySearch([1, 3, 5, 7, 9], 1)",
//             expectedOutput: 0,
//             description: "Target 1 is at index 0",
//           },
//           {
//             input: "binarySearch([1, 3, 5, 7, 9], 9)",
//             expectedOutput: 4,
//             description: "Target 9 is at index 4",
//           },
//         ],
//         hints: [
//           "Use two pointers (left and right)",
//           "Calculate middle index",
//           "Compare target with middle element",
//           "Adjust search range based on comparison",
//         ],
//         isActive: true,
//         createdAt: new Date(),
//         updatedAt: new Date(),
//       },
//       {
//         id: nanoid(),
//         title: "Merge Sorted Arrays",
//         slug: "merge-sorted-arrays",
//         description: "Merge two sorted arrays into one",
//         instructions:
//           "Write a function called 'mergeSortedArrays' that takes two sorted arrays and returns a new sorted array containing all elements",
//         languageId: languages[0].id, // JavaScript
//         topicId: topics[2].id, // Arrays & Objects
//         type: "challenge" as const,
//         difficulty: "intermediate" as const,
//         points: 25,
//         timeLimit: 20,
//         starterCode:
//           "function mergeSortedArrays(arr1, arr2) {\n  // Your code here\n}",
//         solution:
//           "function mergeSortedArrays(arr1, arr2) {\n  const merged = [];\n  let i = 0, j = 0;\n  \n  while (i < arr1.length && j < arr2.length) {\n    if (arr1[i] <= arr2[j]) {\n      merged.push(arr1[i]);\n      i++;\n    } else {\n      merged.push(arr2[j]);\n      j++;\n    }\n  }\n  \n  while (i < arr1.length) {\n    merged.push(arr1[i]);\n    i++;\n  }\n  \n  while (j < arr2.length) {\n    merged.push(arr2[j]);\n    j++;\n  }\n  \n  return merged;\n}",
//         testCases: [
//           {
//             input: "mergeSortedArrays([1, 3, 5], [2, 4, 6])",
//             expectedOutput: [1, 2, 3, 4, 5, 6],
//             description: "Should merge and sort both arrays",
//           },
//           {
//             input: "mergeSortedArrays([1, 2, 3], [4, 5, 6])",
//             expectedOutput: [1, 2, 3, 4, 5, 6],
//             description: "Should handle non-overlapping arrays",
//           },
//           {
//             input: "mergeSortedArrays([], [1, 2, 3])",
//             expectedOutput: [1, 2, 3],
//             description: "Should handle empty first array",
//           },
//           {
//             input: "mergeSortedArrays([1, 2, 3], [])",
//             expectedOutput: [1, 2, 3],
//             description: "Should handle empty second array",
//           },
//         ],
//         hints: [
//           "Use two pointers to track positions in both arrays",
//           "Compare elements and add smaller one to result",
//           "Handle remaining elements after one array is exhausted",
//         ],
//         isActive: true,
//         createdAt: new Date(),
//         updatedAt: new Date(),
//       },
//       {
//         id: nanoid(),
//         title: "Valid Parentheses",
//         slug: "valid-parentheses",
//         description: "Check if parentheses are balanced",
//         instructions:
//           "Write a function called 'isValidParentheses' that takes a string containing only parentheses and returns true if they are balanced",
//         languageId: languages[0].id, // JavaScript
//         topicId: topics[3].id, // Control Flow
//         type: "challenge" as const,
//         difficulty: "intermediate" as const,
//         points: 25,
//         timeLimit: 20,
//         starterCode: "function isValidParentheses(s) {\n  // Your code here\n}",
//         solution:
//           "function isValidParentheses(s) {\n  const stack = [];\n  const pairs = { '(': ')', '[': ']', '{': '}' };\n  \n  for (let char of s) {\n    if (pairs[char]) {\n      stack.push(char);\n    } else if (char === ')' || char === ']' || char === '}') {\n      if (stack.length === 0 || pairs[stack.pop()] !== char) {\n        return false;\n      }\n    }\n  }\n  \n  return stack.length === 0;\n}",
//         testCases: [
//           {
//             input: "isValidParentheses('()')",
//             expectedOutput: true,
//             description: "Simple parentheses should be valid",
//           },
//           {
//             input: "isValidParentheses('()[]{}')",
//             expectedOutput: true,
//             description: "Multiple types should be valid",
//           },
//           {
//             input: "isValidParentheses('(]')",
//             expectedOutput: false,
//             description: "Mismatched brackets should be invalid",
//           },
//           {
//             input: "isValidParentheses('([)]')",
//             expectedOutput: false,
//             description: "Interleaved brackets should be invalid",
//           },
//           {
//             input: "isValidParentheses('{[]}')",
//             expectedOutput: true,
//             description: "Nested brackets should be valid",
//           },
//         ],
//         hints: [
//           "Use a stack to track opening brackets",
//           "When you see a closing bracket, check if it matches the last opening bracket",
//           "All brackets must be closed in the correct order",
//         ],
//         isActive: true,
//         createdAt: new Date(),
//         updatedAt: new Date(),
//       },
//     ];

//     try {
//       // Read existing exercise slugs first to avoid false-positive skips
//       const existing = await db.select({ slug: exercise.slug }).from(exercise);
//       const existingSlugs = new Set(existing.map((e) => e.slug));

//       const toInsert = exercises.filter((e) => !existingSlugs.has(e.slug));

//       if (toInsert.length === 0) {
//         console.log(
//           `ℹ️  No new exercises to insert (all ${exercises.length} present)\n`
//         );
//       } else {
//         await db.insert(exercise).values(toInsert);
//         console.log(
//           `✅ Inserted ${toInsert.length} new exercises (${
//             exercises.length - toInsert.length
//           } already existed)\n`
//         );
//       }
//     } catch (error) {
//       console.log(`⚠️  Exercises insert encountered an error, continuing.\n`);
//     }

//     // ============================================
//     // 5. CREATE THEORY ARTICLES
//     // ============================================
//     console.log("📖 Creating theory articles...");

//     const articles = [
//       {
//         id: nanoid(),
//         title: "Introduction to JavaScript Variables",
//         slug: "introduction-javascript-variables",
//         content: `# Introduction to JavaScript Variables

// Variables are containers for storing data values. In JavaScript, you can declare variables using three different keywords:

// ## var
// The \`var\` keyword was the original way to declare variables in JavaScript:

// \`\`\`javascript
// var name = "John";
// var age = 25;
// \`\`\`

// ## let
// The \`let\` keyword was introduced in ES6 and provides block scope:

// \`\`\`javascript
// let name = "John";
// let age = 25;
// \`\`\`

// ## const
// The \`const\` keyword creates a constant that cannot be reassigned:

// \`\`\`javascript
// const name = "John";
// const age = 25;
// \`\`\`

// ## Key Differences
// - \`var\` has function scope
// - \`let\` and \`const\` have block scope
// - \`const\` cannot be reassigned
// - \`let\` can be reassigned but not redeclared in the same scope`,
//         excerpt:
//           "Learn about the different ways to declare variables in JavaScript and when to use each one.",
//         languageId: languages[0].id, // JavaScript
//         topicId: topics[0].id, // Variables & Data Types
//         difficulty: "beginner" as const,
//         readingTime: 5,
//         tags: ["variables", "declaration", "scope"],
//         isPublished: true,
//         publishedAt: new Date(),
//         createdAt: new Date(),
//         updatedAt: new Date(),
//       },
//       {
//         id: nanoid(),
//         title: "Understanding JavaScript Functions",
//         slug: "understanding-javascript-functions",
//         content: `# Understanding JavaScript Functions

// Functions are reusable blocks of code that perform specific tasks. They are fundamental to JavaScript programming.

// ## Function Declaration
// \`\`\`javascript
// function greet(name) {
//   return "Hello, " + name;
// }
// \`\`\`

// ## Function Expression
// \`\`\`javascript
// const greet = function(name) {
//   return "Hello, " + name;
// };
// \`\`\`

// ## Arrow Functions (ES6+)
// \`\`\`javascript
// const greet = (name) => {
//   return "Hello, " + name;
// };

// // Shorter syntax for single expressions
// const greet = name => "Hello, " + name;
// \`\`\`

// ## Parameters and Arguments
// - **Parameters**: Variables defined in the function declaration
// - **Arguments**: Values passed to the function when called

// \`\`\`javascript
// function add(a, b) { // a and b are parameters
//   return a + b;
// }

// add(5, 3); // 5 and 3 are arguments
// \`\`\``,
//         excerpt:
//           "Master the different ways to create and use functions in JavaScript.",
//         languageId: languages[0].id, // JavaScript
//         topicId: topics[1].id, // Functions
//         difficulty: "beginner" as const,
//         readingTime: 8,
//         tags: ["functions", "arrow-functions", "parameters"],
//         isPublished: true,
//         publishedAt: new Date(),
//         createdAt: new Date(),
//         updatedAt: new Date(),
//       },
//       {
//         id: nanoid(),
//         title: "Array Methods in JavaScript",
//         slug: "array-methods-javascript",
//         content: `# Array Methods in JavaScript

// JavaScript provides many built-in methods to work with arrays. Here are the most commonly used ones:

// ## forEach()
// Executes a function for each array element:

// \`\`\`javascript
// const numbers = [1, 2, 3, 4, 5];
// numbers.forEach(num => console.log(num));
// \`\`\`

// ## map()
// Creates a new array with the results of calling a function on every element:

// \`\`\`javascript
// const numbers = [1, 2, 3, 4, 5];
// const doubled = numbers.map(num => num * 2);
// // Result: [2, 4, 6, 8, 10]
// \`\`\`

// ## filter()
// Creates a new array with elements that pass a test:

// \`\`\`javascript
// const numbers = [1, 2, 3, 4, 5];
// const evenNumbers = numbers.filter(num => num % 2 === 0);
// // Result: [2, 4]
// \`\`\`

// ## reduce()
// Reduces the array to a single value:

// \`\`\`javascript
// const numbers = [1, 2, 3, 4, 5];
// const sum = numbers.reduce((acc, num) => acc + num, 0);
// // Result: 15
// \`\`\`

// ## find()
// Returns the first element that satisfies a condition:

// \`\`\`javascript
// const numbers = [1, 2, 3, 4, 5];
// const found = numbers.find(num => num > 3);
// // Result: 4
// \`\`\``,
//         excerpt:
//           "Explore the powerful array methods that make JavaScript programming more efficient.",
//         languageId: languages[0].id, // JavaScript
//         topicId: topics[2].id, // Arrays & Objects
//         difficulty: "intermediate" as const,
//         readingTime: 10,
//         tags: ["arrays", "methods", "functional-programming"],
//         isPublished: true,
//         publishedAt: new Date(),
//         createdAt: new Date(),
//         updatedAt: new Date(),
//       },
//     ];

//     try {
//       await db.insert(theory_article).values(articles);
//       console.log(`✅ Created ${articles.length} theory articles\n`);
//     } catch (error) {
//       console.log(
//         `⚠️  Articles may already exist, skipping article creation\n`
//       );
//     }

//     // ============================================
//     // 6. CREATE USER SUBMISSIONS
//     // ============================================
//     console.log("📝 Creating user submissions...");

//     const submissions = [
//       {
//         id: nanoid(),
//         userId: users[0].id,
//         exerciseId: exercises[0].id,
//         code: "function greet() {\n  return 'Hello, World!';\n}",
//         language: "javascript",
//         status: "passed" as const,
//         testResults: {
//           passed: 1,
//           total: 1,
//           details: [
//             {
//               testCase: 1,
//               passed: true,
//               input: "greet()",
//               expectedOutput: "Hello, World!",
//               actualOutput: "Hello, World!",
//             },
//           ],
//         },
//         executionTime: 2,
//         memoryUsage: 1024,
//         errorMessage: null,
//         submittedAt: new Date("2024-01-15T10:30:00"),
//         completedAt: new Date("2024-01-15T10:30:02"),
//       },
//       {
//         id: nanoid(),
//         userId: users[1].id,
//         exerciseId: exercises[1].id,
//         code: "function sumArray(numbers) {\n  let sum = 0;\n  for (let i = 0; i < numbers.length; i++) {\n    sum += numbers[i];\n  }\n  return sum;\n}",
//         language: "javascript",
//         status: "passed" as const,
//         testResults: {
//           passed: 3,
//           total: 3,
//           details: [
//             {
//               testCase: 1,
//               passed: true,
//               input: "sumArray([1, 2, 3, 4])",
//               expectedOutput: 10,
//               actualOutput: 10,
//             },
//             {
//               testCase: 2,
//               passed: true,
//               input: "sumArray([5, -3, 8])",
//               expectedOutput: 10,
//               actualOutput: 10,
//             },
//             {
//               testCase: 3,
//               passed: true,
//               input: "sumArray([])",
//               expectedOutput: 0,
//               actualOutput: 0,
//             },
//           ],
//         },
//         executionTime: 5,
//         memoryUsage: 2048,
//         errorMessage: null,
//         submittedAt: new Date("2024-01-16T14:20:00"),
//         completedAt: new Date("2024-01-16T14:20:05"),
//       },
//     ];

//     try {
//       await db.insert(submission).values(submissions);
//       console.log(`✅ Created ${submissions.length} submissions\n`);
//     } catch (error) {
//       console.log(
//         `⚠️  Submissions may already exist, skipping submission creation\n`
//       );
//     }

//     // ============================================
//     // 7. CREATE USER PROGRESS
//     // ============================================
//     console.log("📊 Creating user progress...");

//     const userProgresses = [
//       {
//         id: nanoid(),
//         userId: users[0].id,
//         exerciseId: exercises[0].id,
//         isCompleted: true,
//         completedAt: new Date("2024-01-15T10:30:02"),
//         attempts: 1,
//         bestScore: 10,
//         lastSubmittedAt: new Date("2024-01-15T10:30:00"),
//         createdAt: new Date(),
//         updatedAt: new Date(),
//       },
//       {
//         id: nanoid(),
//         userId: users[1].id,
//         exerciseId: exercises[1].id,
//         isCompleted: true,
//         completedAt: new Date("2024-01-16T14:20:05"),
//         attempts: 1,
//         bestScore: 15,
//         lastSubmittedAt: new Date("2024-01-16T14:20:00"),
//         createdAt: new Date(),
//         updatedAt: new Date(),
//       },
//     ];

//     try {
//       await db.insert(user_progress).values(userProgresses);
//       console.log(`✅ Created ${userProgresses.length} progress records\n`);
//     } catch (error) {
//       console.log(
//         `⚠️  User progress may already exist, skipping progress creation\n`
//       );
//     }

//     // ============================================
//     // 8. CREATE READING PROGRESS
//     // ============================================
//     console.log("📚 Creating reading progress...");

//     const readingProgresses = [
//       {
//         id: nanoid(),
//         userId: users[0].id,
//         articleId: articles[0].id,
//         isCompleted: true,
//         completedAt: new Date("2024-01-14T16:45:00"),
//         readingTime: 300, // 5 minutes
//         lastReadAt: new Date("2024-01-14T16:45:00"),
//         createdAt: new Date(),
//         updatedAt: new Date(),
//       },
//       {
//         id: nanoid(),
//         userId: users[1].id,
//         articleId: articles[1].id,
//         isCompleted: true,
//         completedAt: new Date("2024-01-15T09:30:00"),
//         readingTime: 480, // 8 minutes
//         lastReadAt: new Date("2024-01-15T09:30:00"),
//         createdAt: new Date(),
//         updatedAt: new Date(),
//       },
//     ];

//     try {
//       await db.insert(reading_progress).values(readingProgresses);
//       console.log(
//         `✅ Created ${readingProgresses.length} reading progress records\n`
//       );
//     } catch (error) {
//       console.log(
//         `⚠️  Reading progress may already exist, skipping reading progress creation\n`
//       );
//     }

//     // ============================================
//     // 9. CREATE USER STATISTICS
//     // ============================================
//     console.log("📈 Creating user statistics...");

//     const userStats = [
//       {
//         id: nanoid(),
//         userId: users[0].id,
//         totalExercisesCompleted: 1,
//         totalArticlesRead: 1,
//         totalPointsEarned: 10,
//         currentStreak: 3,
//         longestStreak: 5,
//         languagesLearned: ["javascript"],
//         topicsMastered: ["functions"],
//         lastActivityAt: new Date("2024-01-15T10:30:02"),
//         createdAt: new Date(),
//         updatedAt: new Date(),
//       },
//       {
//         id: nanoid(),
//         userId: users[1].id,
//         totalExercisesCompleted: 1,
//         totalArticlesRead: 1,
//         totalPointsEarned: 15,
//         currentStreak: 7,
//         longestStreak: 12,
//         languagesLearned: ["javascript", "typescript"],
//         topicsMastered: ["arrays-objects", "functions"],
//         lastActivityAt: new Date("2024-01-16T14:20:05"),
//         createdAt: new Date(),
//         updatedAt: new Date(),
//       },
//     ];

//     try {
//       await db.insert(user_stats).values(userStats);
//       console.log(`✅ Created ${userStats.length} user statistics\n`);
//     } catch (error) {
//       console.log(
//         `⚠️  User statistics may already exist, skipping statistics creation\n`
//       );
//     }

//     // ============================================
//     // SUMMARY
//     // ============================================
//     console.log("═══════════════════════════════════════");
//     console.log("✅ Database seeding completed!");
//     console.log("═══════════════════════════════════════");
//     console.log(`👤 Users: ${users.length}`);
//     console.log(`💻 Languages: ${languages.length}`);
//     console.log(`📚 Topics: ${topics.length}`);
//     console.log(`🎯 Exercises: ${exercises.length}`);
//     console.log(`📖 Theory Articles: ${articles.length}`);
//     console.log(`📝 Submissions: ${submissions.length}`);
//     console.log(`📊 User Progress: ${userProgresses.length}`);
//     console.log(`📚 Reading Progress: ${readingProgresses.length}`);
//     console.log(`📈 User Statistics: ${userStats.length}`);
//     console.log("═══════════════════════════════════════\n");
//   } catch (error) {
//     console.error("❌ Error seeding database:", error);
//     throw error;
//   }
// }

// // Run the seed function
// seedDatabase()
//   .then(() => {
//     console.log("🎉 Seed completed successfully!");
//     process.exit(0);
//   })
//   .catch((error) => {
//     console.error("💥 Seed failed:", error);
//     process.exit(1);
//   });
