import { drizzle } from "drizzle-orm/neon-http";
import { neon } from "@neondatabase/serverless";
import { nanoid } from "nanoid";
import { config } from "dotenv";

config({ path: ".env.local" });

import { exercise, language, topic } from "./schema";
import { eq } from "drizzle-orm";

type Db = ReturnType<typeof drizzle>;

async function ensureLanguage(db: Db, name: string, type: string) {
  const existing = await db
    .select()
    .from(language)
    .where(eq(language.name, name));
  if (existing.length > 0) return existing[0].id;
  const id = nanoid();
  await db.insert(language).values({
    id,
    name,
    type: type as any,
    version: "ES2023",
    description: "The programming language of the web",
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  });
  return id;
}

async function ensureTopic(
  db: Db,
  name: string,
  slug: string,
  color = "#3B82F6"
) {
  const existing = await db.select().from(topic).where(eq(topic.slug, slug));
  if (existing.length > 0) return existing[0].id;
  const id = nanoid();
  await db.insert(topic).values({
    id,
    name,
    slug,
    description: name,
    icon: "📚",
    color,
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  });
  return id;
}

async function insertExercises(
  db: Db,
  items: Array<Parameters<typeof buildExercise>[0]>
) {
  // Fetch existing slugs to skip duplicates
  const existing = await db.select({ slug: exercise.slug }).from(exercise);
  const existingSlugs = new Set(existing.map((e) => e.slug));

  const toInsert = items
    .filter((e) => !existingSlugs.has(e.slug))
    .map(buildExercise);
  if (toInsert.length === 0) return { inserted: 0 };
  await db.insert(exercise).values(toInsert);
  return { inserted: toInsert.length };
}

function buildExercise(input: {
  title: string;
  slug: string;
  description: string;
  instructions: string;
  languageId: string;
  topicId: string;
  type: "practice" | "challenge" | "quiz" | "theory";
  difficulty: "beginner" | "intermediate" | "advanced";
  points: number;
  timeLimit: number;
  starterCode: string;
  solution: string;
  testCases: Array<{
    input: string;
    expectedOutput: any;
    description?: string;
  }>;
  hints: string[];
}) {
  return {
    id: nanoid(),
    title: input.title,
    slug: input.slug,
    description: input.description,
    instructions: input.instructions,
    languageId: input.languageId,
    topicId: input.topicId,
    type: input.type,
    difficulty: input.difficulty,
    points: input.points,
    timeLimit: input.timeLimit,
    starterCode: input.starterCode,
    solution: input.solution,
    testCases: input.testCases as any,
    hints: input.hints as any,
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  };
}

export async function insertEs6AndDomExercises() {
  const sql = neon(process.env.DATABASE_URL!);
  const db = drizzle(sql);

  const jsId = await ensureLanguage(db, "JavaScript", "javascript");
  const es6Id = await ensureTopic(
    db,
    "ES6+ Features",
    "es6-features",
    "#8B5CF6"
  );
  const domId = await ensureTopic(db, "DOM", "dom", "#0EA5E9");

  const es6Exercises = [
    {
      title: "Arrow Functions Basics",
      slug: "arrow-functions-basics",
      description: "Rewrite to arrow functions and compute sum",
      instructions:
        "Write a function 'sum' using arrow syntax that returns the sum of two numbers",
      languageId: jsId,
      topicId: es6Id,
      type: "practice" as const,
      difficulty: "beginner" as const,
      points: 10,
      timeLimit: 5,
      starterCode: "const sum = function(a, b) {\n  // Your code here\n}\n",
      solution: "const sum = (a, b) => a + b;",
      testCases: [
        { input: "sum(2, 3)", expectedOutput: 5, description: "2 + 3 = 5" },
        { input: "sum(-1, 1)", expectedOutput: 0, description: "-1 + 1 = 0" },
      ],
      hints: ["Arrow fn: const fn = (args) => expr"],
    },
    {
      title: "Destructuring Objects",
      slug: "destructuring-objects",
      description: "Use object destructuring to extract fields",
      instructions:
        "Write a function 'getCity' that takes an object { user: { address: { city } } } and returns the city using destructuring",
      languageId: jsId,
      topicId: es6Id,
      type: "practice" as const,
      difficulty: "beginner" as const,
      points: 12,
      timeLimit: 8,
      starterCode:
        "function getCity(data) {\n  // Extract city using destructuring and return it\n}\n",
      solution:
        "function getCity(data) {\n  const { user: { address: { city } } } = data;\n  return city;\n}",
      testCases: [
        {
          input: "getCity({ user: { address: { city: 'Hanoi' } } })",
          expectedOutput: "Hanoi",
        },
        {
          input: "getCity({ user: { address: { city: 'Tokyo' } } })",
          expectedOutput: "Tokyo",
        },
      ],
      hints: ["Nested destructuring: const { a: { b } } = obj"],
    },
    {
      title: "Spread and Rest Parameters",
      slug: "spread-rest-parameters",
      description: "Use rest to collect args and spread to merge arrays",
      instructions:
        "Implement 'mergeAndSum(...arrays)' that merges any number of arrays and returns the sum of all numbers",
      languageId: jsId,
      topicId: es6Id,
      type: "challenge" as const,
      difficulty: "intermediate" as const,
      points: 20,
      timeLimit: 15,
      starterCode:
        "function mergeAndSum(/* your params */) {\n  // Your code here\n}\n",
      solution:
        "function mergeAndSum(...arrays) {\n  const merged = [].concat(...arrays);\n  return merged.reduce((s, n) => s + n, 0);\n}",
      testCases: [
        { input: "mergeAndSum([1,2],[3,4])", expectedOutput: 10 },
        { input: "mergeAndSum([5],[5,5],[5])", expectedOutput: 20 },
      ],
      hints: ["Rest in params (...args)", "Spread arrays with ...arr"],
    },
    {
      title: "Template Literals",
      slug: "template-literals",
      description: "Use template literals to format a greeting",
      instructions:
        "Write 'greet(name, lang)' returning `Hello, ${name}!` when lang='en' else `Xin chào, ${name}!`",
      languageId: jsId,
      topicId: es6Id,
      type: "practice" as const,
      difficulty: "beginner" as const,
      points: 10,
      timeLimit: 5,
      starterCode: "function greet(name, lang) {\n  // Your code here\n}\n",
      solution:
        "function greet(name, lang) {\n  return lang === 'en' ? `Hello, ${name}!` : `Xin chào, ${name}!`;\n}",
      testCases: [
        { input: "greet('Tri', 'en')", expectedOutput: "Hello, Tri!" },
        { input: "greet('Tri', 'vi')", expectedOutput: "Xin chào, Tri!" },
      ],
      hints: ["Backticks and ${expr}"],
    },
    {
      title: "Default Parameters",
      slug: "default-parameters",
      description: "Use default parameters for missing values",
      instructions: "Implement 'power(base, exp=2)' returning base^exp",
      languageId: jsId,
      topicId: es6Id,
      type: "practice" as const,
      difficulty: "beginner" as const,
      points: 10,
      timeLimit: 5,
      starterCode:
        "function power(base, exp /* default here */) {\n  // Your code here\n}\n",
      solution: "function power(base, exp = 2) { return base ** exp; }",
      testCases: [
        { input: "power(3)", expectedOutput: 9 },
        { input: "power(2,3)", expectedOutput: 8 },
      ],
      hints: ["function fn(a=1) {}"],
    },
    {
      title: "Async/Await Basics",
      slug: "async-await-basics",
      description: "Return resolved value using async/await",
      instructions:
        "Implement 'getValue()' that awaits a Promise.resolve(42) and returns 42",
      languageId: jsId,
      topicId: es6Id,
      type: "challenge" as const,
      difficulty: "intermediate" as const,
      points: 20,
      timeLimit: 15,
      starterCode: "async function getValue() {\n  // Your code here\n}\n",
      solution:
        "async function getValue() { const v = await Promise.resolve(42); return v; }",
      testCases: [
        { input: "(async ()=> await getValue())()", expectedOutput: 42 },
      ],
      hints: ["Use await with Promise.resolve"],
    },
  ];

  const domExercises = [
    {
      title: "Class Toggle",
      slug: "dom-class-toggle",
      description: "Return class list string after toggle",
      instructions:
        "Write 'toggleActive(classes)' which receives a space-separated class string and toggles 'active' (add if missing, remove if present), return the new string",
      languageId: jsId,
      topicId: domId,
      type: "practice" as const,
      difficulty: "beginner" as const,
      points: 12,
      timeLimit: 8,
      starterCode:
        "function toggleActive(classString) {\n  // Your code here\n}\n",
      solution:
        "function toggleActive(classString) {\n  const set = new Set(classString.trim().split(/s+/).filter(Boolean));\n  if (set.has('active')) set.delete('active'); else set.add('active');\n  return Array.from(set).join(' ');\n}",
      testCases: [
        {
          input: "toggleActive('btn primary')",
          expectedOutput: "btn primary active",
        },
        { input: "toggleActive('btn active')", expectedOutput: "btn" },
      ],
      hints: ["Use Set to manage unique classes"],
    },
    {
      title: "Serialize Form Data",
      slug: "dom-serialize-form",
      description: "Serialize key=value pairs from object simulating form",
      instructions:
        "Implement 'serialize(obj)' returning a query string like 'a=1&b=2' from a flat object",
      languageId: jsId,
      topicId: domId,
      type: "practice" as const,
      difficulty: "beginner" as const,
      points: 12,
      timeLimit: 8,
      starterCode: "function serialize(obj) {\n  // Your code here\n}\n",
      solution:
        "function serialize(obj) {\n  return Object.entries(obj).map(([k,v]) => `${encodeURIComponent(k)}=${encodeURIComponent(String(v))}`).join('&');\n}",
      testCases: [
        { input: "serialize({a:1,b:2})", expectedOutput: "a=1&b=2" },
        {
          input: "serialize({q:'hello world'})",
          expectedOutput: "q=hello%20world",
        },
      ],
      hints: ["Object.entries, encodeURIComponent"],
    },
    {
      title: "Debounce Implementation",
      slug: "dom-debounce",
      description: "Return number of times debounced fn actually runs",
      instructions:
        "Implement 'createCounterDebounced(delay)' that returns { trigger, count } where trigger increments after waiting 'delay' ms without another call; For tests we simulate synchronous calls and then force flush()",
      languageId: jsId,
      topicId: domId,
      type: "challenge" as const,
      difficulty: "intermediate" as const,
      points: 20,
      timeLimit: 15,
      starterCode:
        "function createCounterDebounced(delay) {\n  // Return an object with trigger() and flush() and a count property\n}\n",
      solution:
        "function createCounterDebounced(delay){\n  let timer = null;\n  let count = 0;\n  function run(){ count++; }\n  function trigger(){\n    if (timer) clearTimeout(timer);\n    timer = setTimeout(run, delay);\n  }\n  function flush(){ if (timer){ clearTimeout(timer); run(); timer=null;} }\n  return { trigger, flush, get count(){ return count; } };\n}",
      testCases: [
        {
          input:
            "(() => { const c=createCounterDebounced(0); c.trigger(); c.trigger(); c.flush(); return c.count; })()",
          expectedOutput: 1,
        },
      ],
      hints: ["Use setTimeout/clearTimeout"],
    },
  ];

  const { inserted: es6Inserted } = await insertExercises(db, es6Exercises);
  const { inserted: domInserted } = await insertExercises(db, domExercises);

  return { es6Inserted, domInserted };
}

// Allow running directly via tsx
if (require.main === module) {
  insertEs6AndDomExercises()
    .then((r) => {
      console.log(`✅ Inserted ES6: ${r.es6Inserted}, DOM: ${r.domInserted}`);
      process.exit(0);
    })
    .catch((e) => {
      console.error("💥 Insert failed:", e);
      process.exit(1);
    });
}
