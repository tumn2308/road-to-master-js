import { drizzle } from "drizzle-orm/neon-http";
import { neon } from "@neondatabase/serverless";
import { nanoid } from "nanoid";
import { config } from "dotenv";
import { theory_article, topic, language } from "./schema";
import { eq } from "drizzle-orm";

config({ path: ".env.local" });

async function insertTheoryData() {
  try {
    console.log("🌱 Starting theory data insertion...");

    // Create database connection
    const sql = neon(process.env.DATABASE_URL!);
    const db = drizzle(sql);

    // First, ensure JavaScript language exists
    const jsLanguage = await db
      .select()
      .from(language)
      .where(eq(language.name, "JavaScript"))
      .limit(1);

    if (jsLanguage.length === 0) {
      await db.insert(language).values({
        id: nanoid(),
        name: "JavaScript",
        type: "javascript",
        version: "ES6+",
        description: "Modern JavaScript with ES6+ features",
        icon: "🟨",
        color: "#F7DF1E",
        isActive: true,
      });
      console.log("✅ Created JavaScript language");
    }

    // Ensure ES6+ Features topic exists
    const es6Topic = await db
      .select()
      .from(topic)
      .where(eq(topic.name, "ES6+ Features"))
      .limit(1);

    if (es6Topic.length === 0) {
      await db.insert(topic).values({
        id: nanoid(),
        name: "ES6+ Features",
        slug: "es6-features",
        description: "Modern JavaScript features introduced in ES6 and later",
        icon: "⚡",
        color: "#4F46E5",
        isActive: true,
      });
      console.log("✅ Created ES6+ Features topic");
    }

    // Get the IDs
    const jsLang = await db
      .select()
      .from(language)
      .where(eq(language.name, "JavaScript"))
      .limit(1);

    const es6Top = await db
      .select()
      .from(topic)
      .where(eq(topic.name, "ES6+ Features"))
      .limit(1);

    const languageId = jsLang[0].id;
    const topicId = es6Top[0].id;

    // Theory articles based on your JavaScript files
    const theoryArticles = [
      {
        id: nanoid(),
        title: "JavaScript Block Scoping: let, const, and var",
        slug: "javascript-block-scoping-let-const-var",
        content: `
<h2>Understanding Variable Declarations in JavaScript</h2>

<p>JavaScript has three ways to declare variables: <code>var</code>, <code>let</code>, and <code>const</code>. Each has different scoping rules and behaviors that are crucial to understand.</p>

<h3>1. Variable Declaration Types</h3>

<p><strong>let</strong> and <strong>const</strong> are called declared variables (3 biến cơ bản để khai báo biến trong js). The key differences are:</p>

<ul>
  <li><strong>let</strong> can be redeclared but <strong>const</strong> cannot</li>
  <li><strong>let</strong> and <strong>const</strong> are block scoped</li>
  <li><strong>var</strong> is function scoped, not block scoped</li>
</ul>

<h3>2. Block Scoping</h3>

<p><strong>let</strong> and <strong>const</strong> are block scoped, meaning they are only accessible within the block they are declared in:</p>

<pre><code>{
  let c = 10;
  const d = 20;
  console.log(c, d); // 10, 20
}
console.log(c, d); // Error: c and d are not defined</code></pre>

<h3>3. Function Scoping vs Block Scoping</h3>

<p><strong>var</strong> is not block scoped but function scoped:</p>

<pre><code>{
  var x = 10;
  console.log(x); // 10
}
console.log(x); // 10 (accessible outside block)</code></pre>

<h3>4. Global Scope Behavior</h3>

<p>The global scope is the scope that is not inside any block or function. Here's a key difference:</p>

<pre><code>// var behavior
var z = 10;
{
  var z = 20;
  console.log("Inside block:", z); // 20
}
console.log("Global scope:", z); // 20

// let behavior
let w = 10;
{
  let w = 20;
  console.log("Inside block:", w); // 20
}
console.log("Global scope:", w); // 10</code></pre>

<h3>5. Best Practices</h3>

<p>In JSX or TSX, never use <code>var</code>, always use <code>let</code> or <code>const</code>. The <code>var</code> keyword is function-scoped, not block-scoped, so any variable declared with <code>var</code> will leak into the global scope and can cause unexpected variable leakage.</p>

<h3>Key Takeaways</h3>
<ul>
  <li>Use <code>const</code> for values that won't change</li>
  <li>Use <code>let</code> for values that will be reassigned</li>
  <li>Avoid <code>var</code> in modern JavaScript</li>
  <li>Understand the difference between block scoping and function scoping</li>
</ul>
        `,
        excerpt:
          "Learn the fundamental differences between let, const, and var in JavaScript, including block scoping, function scoping, and best practices for modern JavaScript development.",
        languageId,
        topicId,
        difficulty: "beginner" as const,
        readingTime: 8,
        tags: [
          "javascript",
          "es6",
          "variables",
          "scoping",
          "let",
          "const",
          "var",
        ],
        isPublished: true,
        publishedAt: new Date(),
      },
      {
        id: nanoid(),
        title: "JavaScript Callbacks and Arrow Functions",
        slug: "javascript-callbacks-arrow-functions",
        content: `
<h2>Understanding Callbacks in JavaScript</h2>

<p>A callback is a function that is passed as an argument to another function. This is a fundamental concept in JavaScript that enables asynchronous programming and functional programming patterns.</p>

<h3>1. What are Callbacks?</h3>

<p>A callback is a function that is passed as an argument to another function (hàm callback là một hàm được truyền vào làm tham số cho một hàm khác).</p>

<pre><code>function greet(name, callback) {
  console.log(\`Hello \${name}\`);
  callback();
}

function greet2() {
  console.log("Hello World");
}

greet("John", greet2);</code></pre>

<h3>2. Arrow Functions as Callbacks</h3>

<p>Arrow functions provide a concise way to write callback functions using the arrow operator <code>=></code>:</p>

<pre><code>const greet3 = (name) => {
  console.log(\`Hello \${name}\`);
};

greet("John", greet3);</code></pre>

<h3>3. Common Use Cases</h3>

<p>Callbacks are commonly used in:</p>
<ul>
  <li>Array methods (map, filter, reduce, forEach)</li>
  <li>Event handlers</li>
  <li>Asynchronous operations</li>
  <li>Higher-order functions</li>
</ul>

<h3>4. Callback Patterns</h3>

<h4>Array Methods</h4>
<pre><code>const numbers = [1, 2, 3, 4, 5];

// Using arrow functions
const doubled = numbers.map(num => num * 2);
const evens = numbers.filter(num => num % 2 === 0);
const sum = numbers.reduce((acc, num) => acc + num, 0);</code></pre>

<h4>Event Handlers</h4>
<pre><code>button.addEventListener('click', (event) => {
  console.log('Button clicked!');
});</code></pre>

<h3>5. Best Practices</h3>
<ul>
  <li>Use arrow functions for simple callbacks</li>
  <li>Use regular functions for complex logic</li>
  <li>Be mindful of <code>this</code> binding in arrow functions</li>
  <li>Consider using Promises or async/await for complex asynchronous operations</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
  <li>Callbacks are functions passed as arguments</li>
  <li>Arrow functions provide concise syntax</li>
  <li>Essential for functional programming patterns</li>
  <li>Foundation for asynchronous programming</li>
</ul>
        `,
        excerpt:
          "Master JavaScript callbacks and arrow functions. Learn how to pass functions as arguments, use arrow function syntax, and implement common callback patterns in modern JavaScript.",
        languageId,
        topicId,
        difficulty: "beginner" as const,
        readingTime: 6,
        tags: [
          "javascript",
          "callbacks",
          "arrow-functions",
          "functional-programming",
        ],
        isPublished: true,
        publishedAt: new Date(),
      },
      {
        id: nanoid(),
        title: "JavaScript Destructuring: Arrays and Objects",
        slug: "javascript-destructuring-arrays-objects",
        content: `
<h2>JavaScript Destructuring Assignment</h2>

<p>Destructuring is a JavaScript expression that allows you to unpack values from arrays or properties from objects into distinct variables. This feature was introduced in ES6 and has become a fundamental part of modern JavaScript.</p>

<h3>1. Array Destructuring</h3>

<p>Array destructuring is a way to unpack values from an array into separate variables:</p>

<pre><code>const numbers = [1, 2, 3, 4, 5];
const [a, b, c, d, e] = numbers;

console.log(a, b, c, d, e); // 1 2 3 4 5</code></pre>

<h3>2. Object Destructuring</h3>

<p>Object destructuring is a way to unpack values from an object into separate variables:</p>

<pre><code>const person = {
  name: "John",
  age: 20,
  city: "New York",
};
const { name, age, city } = person;

console.log(name, age, city); // John 20 New York</code></pre>

<h3>3. Advanced Destructuring Patterns</h3>

<h4>Default Values</h4>
<pre><code>const [a = 1, b = 2] = [3];
console.log(a, b); // 3, 2

const { name = "Anonymous", age = 0 } = {};
console.log(name, age); // Anonymous, 0</code></pre>

<h4>Rest Pattern</h4>
<pre><code>const [first, second, ...rest] = [1, 2, 3, 4, 5];
console.log(first, second, rest); // 1, 2, [3, 4, 5]

const { name, ...otherProps } = { name: "John", age: 30, city: "NYC" };
console.log(name, otherProps); // John, { age: 30, city: "NYC" }</code></pre>

<h4>Nested Destructuring</h4>
<pre><code>const user = {
  name: "John",
  address: {
    street: "123 Main St",
    city: "New York"
  }
};

const { name, address: { street, city } } = user;
console.log(name, street, city); // John, 123 Main St, New York</code></pre>

<h3>4. Practical Use Cases</h3>

<h4>Function Parameters</h4>
<pre><code>function greet({ name, age }) {
  console.log(\`Hello \${name}, you are \${age} years old\`);
}

greet({ name: "John", age: 30 });</code></pre>

<h4>API Responses</h4>
<pre><code>const response = await fetch('/api/user');
const { data: user, status } = await response.json();
const { name, email } = user;</code></pre>

<h4>Array Methods</h4>
<pre><code>const users = [
  { name: "John", age: 30 },
  { name: "Jane", age: 25 }
];

users.forEach(({ name, age }) => {
  console.log(\`\${name} is \${age} years old\`);
});</code></pre>

<h3>5. Best Practices</h3>
<ul>
  <li>Use destructuring for cleaner, more readable code</li>
  <li>Provide default values when appropriate</li>
  <li>Use rest pattern to capture remaining items</li>
  <li>Be careful with nested destructuring - keep it readable</li>
  <li>Consider performance implications for large objects</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
  <li>Destructuring simplifies variable assignment</li>
  <li>Works with both arrays and objects</li>
  <li>Supports default values and rest patterns</li>
  <li>Essential for modern JavaScript development</li>
  <li>Improves code readability and maintainability</li>
</ul>
        `,
        excerpt:
          "Master JavaScript destructuring for arrays and objects. Learn how to unpack values efficiently, use default values, rest patterns, and apply destructuring in real-world scenarios.",
        languageId,
        topicId,
        difficulty: "intermediate" as const,
        readingTime: 10,
        tags: ["javascript", "destructuring", "es6", "arrays", "objects"],
        isPublished: true,
        publishedAt: new Date(),
      },
      {
        id: nanoid(),
        title: "JavaScript String and Array Methods",
        slug: "javascript-string-array-methods",
        content: `
<h2>Essential String and Array Methods in JavaScript</h2>

<p>JavaScript provides powerful built-in methods for manipulating strings and arrays. Understanding these methods is crucial for effective JavaScript development.</p>

<h3>1. String Methods</h3>

<h4>Case Conversion</h4>
<pre><code>const str = "hello world";
console.log(str.toUpperCase()); // HELLO WORLD

const str2 = "HELLO WORLD";
console.log(str2.toLowerCase()); // hello world</code></pre>

<h4>Whitespace Handling</h4>
<pre><code>const str3 = "   hello world   ";
console.log(str3.trim()); // hello world</code></pre>

<h4>String Replacement</h4>
<pre><code>// replace() - replaces first occurrence
const str4 = "hello world hello world";
console.log(str4.replace("world", "javascript")); // hello javascript hello world

// replaceAll() - replaces all occurrences
const str41 = "hello world hello world";
console.log(str41.replaceAll("world", "javascript")); // hello javascript hello javascript</code></pre>

<h4>String Extraction</h4>
<pre><code>const str5 = "hello world";
console.log(str5.substring(0, 5)); // hello
console.log(str5.slice(0, 5)); // hello</code></pre>

<h4>String Splitting and Joining</h4>
<pre><code>const text = "apple banana mango";
const words = text.split(" "); // ["apple", "banana", "mango"]
const combined = words.join(", "); // "apple, banana, mango"</code></pre>

<h4>String Reversal</h4>
<pre><code>const str7 = "hello";
const reversed = str7.split("").reverse().join("");
console.log(reversed); // "olleh"</code></pre>

<h4>String Searching</h4>
<pre><code>const str8 = "hello world";

// includes() - checks if substring exists
console.log(str8.includes(" world")); // true
console.log(str8.includes(" ld")); // false

// indexOf() - returns first occurrence index
console.log(str8.indexOf("l")); // 2
console.log(str8.indexOf("z")); // -1

// startsWith() and endsWith()
console.log(str8.startsWith("hel")); // true
console.log(str8.endsWith("ld")); // true</code></pre>

<h3>2. Array Methods</h3>

<h4>Adding and Removing Elements</h4>
<pre><code>let arr = [2, 3];

// Add to end
arr.push(4);
console.log(arr); // [2, 3, 4]

// Remove from end
arr.pop();
console.log(arr); // [2, 3]

// Add to beginning
arr.unshift(1);
console.log(arr); // [1, 2, 3]

// Remove from beginning
arr.shift();
console.log(arr); // [2, 3]</code></pre>

<h4>Array Manipulation</h4>
<pre><code>const arr1 = [1, 2, 3];

// concat() - joins arrays
const arr2 = arr1.concat([4, 5, 6]);
console.log(arr2); // [1, 2, 3, 4, 5, 6]

// slice() - extracts portion
const arr3 = arr1.slice(0, 2);
console.log(arr3); // [1, 2]

// splice() - adds/removes elements
const arr4 = arr1.splice(1, 1, 9);
console.log("removed:", arr4); // 2
console.log(arr1); // [1, 9, 3]</code></pre>

<h4>Array Transformation</h4>
<pre><code>const arr5 = [1, 2, 3];

// map() - transforms each element
const arr6 = arr5.map(item => item * 2);
console.log("map:", arr6); // [2, 4, 6]

// filter() - keeps elements that pass test
const arr7 = arr5.filter(item => item > 2);
console.log("filter:", arr7); // [3]

// reduce() - reduces to single value
const arr8 = arr5.reduce((acc, current) => acc + current, 0);
console.log("reduce:", arr8); // 6

// forEach() - executes function for each element
arr5.forEach(item => console.log(item)); // 1 2 3

// sort() - sorts array
const arr9 = arr5.sort((a, b) => a - b);
console.log("sort:", arr9); // [1, 2, 3]

// reverse() - reverses array
const arr10 = arr5.reverse();
console.log("reverse:", arr10); // [3, 2, 1]

// find() - finds first element that passes test
const arr11 = arr5.find(item => item > 2);
console.log("find:", arr11); // 3</code></pre>

<h3>3. Method Chaining</h3>
<pre><code>const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

const result = numbers
  .filter(num => num % 2 === 0)  // [2, 4, 6, 8, 10]
  .map(num => num * 2)           // [4, 8, 12, 16, 20]
  .reduce((sum, num) => sum + num, 0); // 60

console.log(result); // 60</code></pre>

<h3>4. Best Practices</h3>
<ul>
  <li>Use <code>map()</code> when you need to transform each element</li>
  <li>Use <code>filter()</code> when you need to select specific elements</li>
  <li>Use <code>reduce()</code> when you need to compute a single value</li>
  <li>Chain methods for complex transformations</li>
  <li>Consider performance for large datasets</li>
  <li>Use modern methods like <code>replaceAll()</code> over <code>replace()</code> with global regex</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
  <li>String methods enable powerful text manipulation</li>
  <li>Array methods provide functional programming capabilities</li>
  <li>Method chaining creates readable, efficient code</li>
  <li>Understanding these methods is essential for JavaScript mastery</li>
  <li>Choose the right method for the right task</li>
</ul>
        `,
        excerpt:
          "Master essential JavaScript string and array methods. Learn string manipulation, array transformation, method chaining, and best practices for efficient JavaScript development.",
        languageId,
        topicId,
        difficulty: "intermediate" as const,
        readingTime: 15,
        tags: [
          "javascript",
          "strings",
          "arrays",
          "methods",
          "functional-programming",
        ],
        isPublished: true,
        publishedAt: new Date(),
      },
    ];

    // Insert theory articles
    for (const article of theoryArticles) {
      try {
        await db.insert(theory_article).values(article);
        console.log(`✅ Created theory article: ${article.title}`);
      } catch (error) {
        console.log(`⚠️  Article already exists: ${article.title}`);
      }
    }

    console.log("🎉 Theory data insertion completed successfully!");
  } catch (error) {
    console.error("❌ Error inserting theory data:", error);
    throw error;
  }
}

// Run the insertion
insertTheoryData()
  .then(() => {
    console.log("✅ Theory data insertion completed");
    process.exit(0);
  })
  .catch((error) => {
    console.error("❌ Theory data insertion failed:", error);
    process.exit(1);
  });
