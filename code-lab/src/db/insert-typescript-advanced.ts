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
    version: "5.0",
    description: "JavaScript with static type definitions",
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

export async function insertTypeScriptAndAdvancedExercises() {
  const sql = neon(process.env.DATABASE_URL!);
  const db = drizzle(sql);

  const tsId = await ensureLanguage(db, "TypeScript", "typescript");
  const jsId = await ensureLanguage(db, "JavaScript", "javascript");

  // TypeScript Topics
  const typesId = await ensureTopic(
    db,
    "TypeScript Types",
    "typescript-types",
    "#3178C6"
  );
  const interfacesId = await ensureTopic(
    db,
    "Interfaces & Classes",
    "interfaces-classes",
    "#7C3AED"
  );
  const genericsId = await ensureTopic(db, "Generics", "generics", "#059669");
  const advancedId = await ensureTopic(
    db,
    "Advanced TypeScript",
    "advanced-typescript",
    "#DC2626"
  );
  const decoratorsId = await ensureTopic(
    db,
    "Decorators & Metadata",
    "decorators-metadata",
    "#EA580C"
  );

  // JavaScript Advanced Topics
  const asyncId = await ensureTopic(
    db,
    "Async Programming",
    "async-programming",
    "#0891B2"
  );
  const functionalId = await ensureTopic(
    db,
    "Functional Programming",
    "functional-programming",
    "#7C2D12"
  );
  const performanceId = await ensureTopic(
    db,
    "Performance & Optimization",
    "performance-optimization",
    "#BE185D"
  );
  const patternsId = await ensureTopic(
    db,
    "Design Patterns",
    "design-patterns",
    "#4338CA"
  );

  const typeScriptExercises = [
    // Basic Types
    {
      title: "Basic Type Annotations",
      slug: "typescript-basic-types",
      description: "Learn fundamental TypeScript type annotations",
      instructions:
        "Create a function 'getUserInfo' that takes a name (string) and age (number) and returns a properly typed object with name and age properties.",
      languageId: tsId,
      topicId: typesId,
      type: "practice" as const,
      difficulty: "beginner" as const,
      points: 10,
      timeLimit: 8,
      starterCode:
        "function getUserInfo(name: string, age: number) {\n  // Return an object with name and age\n}",
      solution:
        "function getUserInfo(name: string, age: number): { name: string; age: number } {\n  return { name, age };\n}",
      testCases: [
        {
          input: "getUserInfo('Alice', 25)",
          expectedOutput: { name: "Alice", age: 25 },
        },
        {
          input: "getUserInfo('Bob', 30)",
          expectedOutput: { name: "Bob", age: 30 },
        },
      ],
      hints: ["Use object literal syntax", "Type the return value explicitly"],
    },
    {
      title: "Union Types",
      slug: "typescript-union-types",
      description: "Work with union types for flexible values",
      instructions:
        "Create a function 'formatId' that accepts either a string or number ID and returns a formatted string with prefix 'ID-'.",
      languageId: tsId,
      topicId: typesId,
      type: "practice" as const,
      difficulty: "beginner" as const,
      points: 12,
      timeLimit: 10,
      starterCode:
        "function formatId(id: string | number): string {\n  // Format the ID with 'ID-' prefix\n}",
      solution:
        "function formatId(id: string | number): string {\n  return `ID-${id}`;\n}",
      testCases: [
        { input: "formatId('123')", expectedOutput: "ID-123" },
        { input: "formatId(456)", expectedOutput: "ID-456" },
      ],
      hints: ["Use template literals", "TypeScript will handle the conversion"],
    },
    {
      title: "Optional Properties",
      slug: "typescript-optional-properties",
      description: "Handle optional object properties",
      instructions:
        "Create a function 'createUser' that takes required name and optional email, returning a user object.",
      languageId: tsId,
      topicId: typesId,
      type: "practice" as const,
      difficulty: "beginner" as const,
      points: 12,
      timeLimit: 10,
      starterCode:
        "interface User {\n  name: string;\n  email?: string;\n}\n\nfunction createUser(name: string, email?: string): User {\n  // Return user object\n}",
      solution:
        "interface User {\n  name: string;\n  email?: string;\n}\n\nfunction createUser(name: string, email?: string): User {\n  return { name, ...(email && { email }) };\n}",
      testCases: [
        { input: "createUser('Alice')", expectedOutput: { name: "Alice" } },
        {
          input: "createUser('Bob', 'bob@example.com')",
          expectedOutput: { name: "Bob", email: "bob@example.com" },
        },
      ],
      hints: [
        "Use optional property syntax with ?",
        "Use spread operator for conditional properties",
      ],
    },
    {
      title: "Array Types",
      slug: "typescript-array-types",
      description: "Type arrays and array methods",
      instructions:
        "Create a function 'processNumbers' that takes an array of numbers and returns a new array with each number doubled.",
      languageId: tsId,
      topicId: typesId,
      type: "practice" as const,
      difficulty: "beginner" as const,
      points: 10,
      timeLimit: 8,
      starterCode:
        "function processNumbers(numbers: number[]): number[] {\n  // Double each number and return new array\n}",
      solution:
        "function processNumbers(numbers: number[]): number[] {\n  return numbers.map(n => n * 2);\n}",
      testCases: [
        { input: "processNumbers([1, 2, 3])", expectedOutput: [2, 4, 6] },
        { input: "processNumbers([5, 10, 15])", expectedOutput: [10, 20, 30] },
      ],
      hints: ["Use array.map() method", "Type the parameter and return value"],
    },
    {
      title: "Function Types",
      slug: "typescript-function-types",
      description: "Define and use function types",
      instructions:
        "Create a type 'MathOperation' for functions that take two numbers and return a number, then create an 'add' function of this type.",
      languageId: tsId,
      topicId: typesId,
      type: "practice" as const,
      difficulty: "intermediate" as const,
      points: 15,
      timeLimit: 12,
      starterCode:
        "type MathOperation = (a: number, b: number) => number;\n\nconst add: MathOperation = (a, b) => {\n  // Return sum of a and b\n};",
      solution:
        "type MathOperation = (a: number, b: number) => number;\n\nconst add: MathOperation = (a, b) => a + b;",
      testCases: [
        { input: "add(5, 3)", expectedOutput: 8 },
        { input: "add(10, -5)", expectedOutput: 5 },
      ],
      hints: [
        "Use arrow function syntax for type definition",
        "Implement the function body",
      ],
    },
    {
      title: "Type Guards",
      slug: "typescript-type-guards",
      description: "Use type guards for runtime type checking",
      instructions:
        "Create a type guard 'isString' and a function 'processValue' that handles string or number inputs differently.",
      languageId: tsId,
      topicId: typesId,
      type: "practice" as const,
      difficulty: "intermediate" as const,
      points: 18,
      timeLimit: 15,
      starterCode:
        "function isString(value: unknown): value is string {\n  // Check if value is string\n}\n\nfunction processValue(value: string | number): string {\n  // Use type guard to handle differently\n}",
      solution:
        "function isString(value: unknown): value is string {\n  return typeof value === 'string';\n}\n\nfunction processValue(value: string | number): string {\n  if (isString(value)) {\n    return value.toUpperCase();\n  }\n  return value.toString();\n}",
      testCases: [
        { input: "processValue('hello')", expectedOutput: "HELLO" },
        { input: "processValue(42)", expectedOutput: "42" },
      ],
      hints: [
        "Use typeof operator in type guard",
        "Use type guard in conditional",
      ],
    },
    {
      title: "Interface Definition",
      slug: "typescript-interface-definition",
      description: "Define and implement interfaces",
      instructions:
        "Create an interface 'Vehicle' with properties brand, model, year, and a method start(). Then create a Car class implementing this interface.",
      languageId: tsId,
      topicId: interfacesId,
      type: "practice" as const,
      difficulty: "intermediate" as const,
      points: 20,
      timeLimit: 15,
      starterCode:
        "interface Vehicle {\n  brand: string;\n  model: string;\n  year: number;\n  start(): string;\n}\n\nclass Car implements Vehicle {\n  // Implement the interface\n}",
      solution:
        "interface Vehicle {\n  brand: string;\n  model: string;\n  year: number;\n  start(): string;\n}\n\nclass Car implements Vehicle {\n  constructor(public brand: string, public model: string, public year: number) {}\n  \n  start(): string {\n    return `${this.brand} ${this.model} started`;\n  }\n}",
      testCases: [
        {
          input: "new Car('Toyota', 'Camry', 2023).start()",
          expectedOutput: "Toyota Camry started",
        },
        {
          input: "new Car('Honda', 'Civic', 2022).start()",
          expectedOutput: "Honda Civic started",
        },
      ],
      hints: ["Use implements keyword", "Implement all interface members"],
    },
    {
      title: "Class Inheritance",
      slug: "typescript-class-inheritance",
      description: "Extend classes with inheritance",
      instructions:
        "Create a base class 'Animal' with name and speak() method, then create a 'Dog' class that extends Animal and overrides speak().",
      languageId: tsId,
      topicId: interfacesId,
      type: "practice" as const,
      difficulty: "intermediate" as const,
      points: 18,
      timeLimit: 15,
      starterCode:
        "class Animal {\n  constructor(protected name: string) {}\n  \n  speak(): string {\n    // Base implementation\n  }\n}\n\nclass Dog extends Animal {\n  // Override speak method\n}",
      solution:
        "class Animal {\n  constructor(protected name: string) {}\n  \n  speak(): string {\n    return `${this.name} makes a sound`;\n  }\n}\n\nclass Dog extends Animal {\n  speak(): string {\n    return `${this.name} barks`;\n  }\n}",
      testCases: [
        { input: "new Dog('Buddy').speak()", expectedOutput: "Buddy barks" },
        { input: "new Dog('Max').speak()", expectedOutput: "Max barks" },
      ],
      hints: ["Use extends keyword", "Override methods with same signature"],
    },
    {
      title: "Generic Functions",
      slug: "typescript-generic-functions",
      description: "Create reusable generic functions",
      instructions:
        "Create a generic function 'identity' that returns the same type as its input, and a generic function 'getFirst' that returns the first element of an array.",
      languageId: tsId,
      topicId: genericsId,
      type: "practice" as const,
      difficulty: "intermediate" as const,
      points: 20,
      timeLimit: 15,
      starterCode:
        "function identity<T>(arg: T): T {\n  // Return the argument\n}\n\nfunction getFirst<T>(arr: T[]): T | undefined {\n  // Return first element\n}",
      solution:
        "function identity<T>(arg: T): T {\n  return arg;\n}\n\nfunction getFirst<T>(arr: T[]): T | undefined {\n  return arr[0];\n}",
      testCases: [
        { input: "identity('hello')", expectedOutput: "hello" },
        { input: "identity(42)", expectedOutput: 42 },
        { input: "getFirst([1, 2, 3])", expectedOutput: 1 },
        { input: "getFirst(['a', 'b'])", expectedOutput: "a" },
      ],
      hints: [
        "Use angle brackets for type parameters",
        "Generic types preserve type information",
      ],
    },
    {
      title: "Generic Interfaces",
      slug: "typescript-generic-interfaces",
      description: "Define generic interfaces for reusable types",
      instructions:
        "Create a generic interface 'Repository' with methods getById, save, and delete. Then create a UserRepository implementing this interface.",
      languageId: tsId,
      topicId: genericsId,
      type: "challenge" as const,
      difficulty: "intermediate" as const,
      points: 25,
      timeLimit: 20,
      starterCode:
        "interface Repository<T> {\n  getById(id: string): T | undefined;\n  save(entity: T): void;\n  delete(id: string): boolean;\n}\n\nclass UserRepository implements Repository<User> {\n  private users: User[] = [];\n  \n  // Implement methods\n}",
      solution:
        "interface Repository<T> {\n  getById(id: string): T | undefined;\n  save(entity: T): void;\n  delete(id: string): boolean;\n}\n\ninterface User {\n  id: string;\n  name: string;\n}\n\nclass UserRepository implements Repository<User> {\n  private users: User[] = [];\n  \n  getById(id: string): User | undefined {\n    return this.users.find(user => user.id === id);\n  }\n  \n  save(entity: User): void {\n    const index = this.users.findIndex(user => user.id === entity.id);\n    if (index >= 0) {\n      this.users[index] = entity;\n    } else {\n      this.users.push(entity);\n    }\n  }\n  \n  delete(id: string): boolean {\n    const index = this.users.findIndex(user => user.id === id);\n    if (index >= 0) {\n      this.users.splice(index, 1);\n      return true;\n    }\n    return false;\n  }\n}",
      testCases: [
        {
          input:
            "const repo = new UserRepository(); repo.save({id: '1', name: 'Alice'}); repo.getById('1')",
          expectedOutput: { id: "1", name: "Alice" },
        },
        {
          input:
            "const repo = new UserRepository(); repo.save({id: '1', name: 'Alice'}); repo.delete('1')",
          expectedOutput: true,
        },
      ],
      hints: [
        "Use generic type parameters in interface",
        "Implement all interface methods",
      ],
    },
    {
      title: "Conditional Types",
      slug: "typescript-conditional-types",
      description: "Use conditional types for type-level logic",
      instructions:
        "Create a conditional type 'NonNullable' that removes null and undefined from a type, and a function that uses it.",
      languageId: tsId,
      topicId: advancedId,
      type: "challenge" as const,
      difficulty: "advanced" as const,
      points: 30,
      timeLimit: 25,
      starterCode:
        "type NonNullable<T> = T extends null | undefined ? never : T;\n\nfunction processValue<T>(value: T): NonNullable<T> {\n  // Return non-null value\n}",
      solution:
        "type NonNullable<T> = T extends null | undefined ? never : T;\n\nfunction processValue<T>(value: T): NonNullable<T> {\n  if (value === null || value === undefined) {\n    throw new Error('Value cannot be null or undefined');\n  }\n  return value as NonNullable<T>;\n}",
      testCases: [
        { input: "processValue('hello')", expectedOutput: "hello" },
        { input: "processValue(42)", expectedOutput: 42 },
      ],
      hints: [
        "Use extends keyword for conditional types",
        "Use never type for impossible cases",
      ],
    },
    {
      title: "Mapped Types",
      slug: "typescript-mapped-types",
      description: "Transform types with mapped types",
      instructions:
        "Create a mapped type 'Partial' that makes all properties optional, and a 'Required' type that makes all properties required.",
      languageId: tsId,
      topicId: advancedId,
      type: "challenge" as const,
      difficulty: "advanced" as const,
      points: 30,
      timeLimit: 25,
      starterCode:
        "type Partial<T> = {\n  [P in keyof T]?: T[P];\n};\n\ntype Required<T> = {\n  [P in keyof T]-?: T[P];\n};\n\ninterface User {\n  id: string;\n  name: string;\n  email?: string;\n}\n\nfunction createUser(userData: Partial<User>): User {\n  // Create user with defaults\n}",
      solution:
        "type Partial<T> = {\n  [P in keyof T]?: T[P];\n};\n\ntype Required<T> = {\n  [P in keyof T]-?: T[P];\n};\n\ninterface User {\n  id: string;\n  name: string;\n  email?: string;\n}\n\nfunction createUser(userData: Partial<User>): User {\n  return {\n    id: userData.id || 'default-id',\n    name: userData.name || 'Anonymous',\n    email: userData.email\n  };\n}",
      testCases: [
        {
          input: "createUser({ name: 'Alice' })",
          expectedOutput: { id: "default-id", name: "Alice", email: undefined },
        },
        {
          input:
            "createUser({ id: '123', name: 'Bob', email: 'bob@example.com' })",
          expectedOutput: { id: "123", name: "Bob", email: "bob@example.com" },
        },
      ],
      hints: [
        "Use keyof operator",
        "Use in operator for iteration",
        "Use ? and -? modifiers",
      ],
    },
    {
      title: "Template Literal Types",
      slug: "typescript-template-literal-types",
      description: "Use template literal types for string manipulation",
      instructions:
        "Create a template literal type 'EventName' that creates event names by combining action and entity, and a function that uses it.",
      languageId: tsId,
      topicId: advancedId,
      type: "challenge" as const,
      difficulty: "advanced" as const,
      points: 30,
      timeLimit: 25,
      starterCode:
        "type EventName<T extends string, U extends string> = `${T}${Capitalize<U>}`;\n\ntype UserEvent = EventName<'user', 'created' | 'updated' | 'deleted'>;\n\nfunction handleEvent(event: UserEvent): string {\n  // Handle the event\n}",
      solution:
        "type EventName<T extends string, U extends string> = `${T}${Capitalize<U>}`;\n\ntype UserEvent = EventName<'user', 'created' | 'updated' | 'deleted'>;\n\nfunction handleEvent(event: UserEvent): string {\n  return `Handling ${event} event`;\n}",
      testCases: [
        {
          input: "handleEvent('userCreated')",
          expectedOutput: "Handling userCreated event",
        },
        {
          input: "handleEvent('userUpdated')",
          expectedOutput: "Handling userUpdated event",
        },
      ],
      hints: [
        "Use template literal syntax with backticks",
        "Use Capitalize utility type",
      ],
    },
    {
      title: "Decorators",
      slug: "typescript-decorators",
      description: "Use decorators for metadata and cross-cutting concerns",
      instructions:
        "Create a class decorator 'LogClass' that logs when a class is instantiated, and apply it to a User class.",
      languageId: tsId,
      topicId: decoratorsId,
      type: "challenge" as const,
      difficulty: "advanced" as const,
      points: 35,
      timeLimit: 30,
      starterCode:
        "function LogClass(target: any) {\n  // Log class instantiation\n  return class extends target {\n    constructor(...args: any[]) {\n      // Call original constructor and log\n    }\n  };\n}\n\n@LogClass\nclass User {\n  constructor(public name: string) {}\n}",
      solution:
        "function LogClass(target: any) {\n  return class extends target {\n    constructor(...args: any[]) {\n      console.log(`Instantiating ${target.name}`);\n      super(...args);\n    }\n  };\n}\n\n@LogClass\nclass User {\n  constructor(public name: string) {}\n}",
      testCases: [
        { input: "new User('Alice')", expectedOutput: "Instantiating User" },
        { input: "new User('Bob')", expectedOutput: "Instantiating User" },
      ],
      hints: [
        "Use @ symbol for decorator syntax",
        "Return a new class that extends the target",
      ],
    },
    {
      title: "Utility Types",
      slug: "typescript-utility-types",
      description: "Use built-in utility types for common transformations",
      instructions:
        "Create functions that use Pick, Omit, and Record utility types to transform object types.",
      languageId: tsId,
      topicId: advancedId,
      type: "practice" as const,
      difficulty: "intermediate" as const,
      points: 25,
      timeLimit: 20,
      starterCode:
        "interface User {\n  id: string;\n  name: string;\n  email: string;\n  password: string;\n}\n\ntype UserPublic = Pick<User, 'id' | 'name' | 'email'>;\ntype UserWithoutPassword = Omit<User, 'password'>;\ntype UserRoles = Record<string, string[]>;\n\nfunction createPublicUser(user: User): UserPublic {\n  // Return only public fields\n}",
      solution:
        "interface User {\n  id: string;\n  name: string;\n  email: string;\n  password: string;\n}\n\ntype UserPublic = Pick<User, 'id' | 'name' | 'email'>;\ntype UserWithoutPassword = Omit<User, 'password'>;\ntype UserRoles = Record<string, string[]>;\n\nfunction createPublicUser(user: User): UserPublic {\n  return {\n    id: user.id,\n    name: user.name,\n    email: user.email\n  };\n}",
      testCases: [
        {
          input:
            "createPublicUser({id: '1', name: 'Alice', email: 'alice@example.com', password: 'secret'})",
          expectedOutput: {
            id: "1",
            name: "Alice",
            email: "alice@example.com",
          },
        },
      ],
      hints: [
        "Use Pick to select specific properties",
        "Use Omit to exclude properties",
        "Use Record for key-value mappings",
      ],
    },
    {
      title: "Discriminated Unions",
      slug: "typescript-discriminated-unions",
      description: "Use discriminated unions for type-safe state management",
      instructions:
        "Create a discriminated union 'ApiResponse' with success and error states, and a function that handles both cases.",
      languageId: tsId,
      topicId: advancedId,
      type: "challenge" as const,
      difficulty: "advanced" as const,
      points: 30,
      timeLimit: 25,
      starterCode:
        "type ApiResponse<T> = \n  | { status: 'success'; data: T }\n  | { status: 'error'; message: string };\n\nfunction handleResponse<T>(response: ApiResponse<T>): string {\n  // Handle both success and error cases\n}",
      solution:
        "type ApiResponse<T> = \n  | { status: 'success'; data: T }\n  | { status: 'error'; message: string };\n\nfunction handleResponse<T>(response: ApiResponse<T>): string {\n  if (response.status === 'success') {\n    return `Success: ${JSON.stringify(response.data)}`;\n  } else {\n    return `Error: ${response.message}`;\n  }\n}",
      testCases: [
        {
          input:
            "handleResponse({ status: 'success', data: { id: 1, name: 'Alice' } })",
          expectedOutput: 'Success: {"id":1,"name":"Alice"}',
        },
        {
          input: "handleResponse({ status: 'error', message: 'Not found' })",
          expectedOutput: "Error: Not found",
        },
      ],
      hints: [
        "Use union types with common discriminant property",
        "Use type narrowing with if statements",
      ],
    },
    {
      title: "Function Overloads",
      slug: "typescript-function-overloads",
      description: "Define function overloads for different parameter types",
      instructions:
        "Create a function 'format' with overloads for string and number inputs, returning different types based on input.",
      languageId: tsId,
      topicId: advancedId,
      type: "challenge" as const,
      difficulty: "advanced" as const,
      points: 30,
      timeLimit: 25,
      starterCode:
        "function format(value: string): string;\nfunction format(value: number): number;\nfunction format(value: string | number): string | number {\n  // Implement the function\n}",
      solution:
        "function format(value: string): string;\nfunction format(value: number): number;\nfunction format(value: string | number): string | number {\n  if (typeof value === 'string') {\n    return value.toUpperCase();\n  } else {\n    return value * 2;\n  }\n}",
      testCases: [
        { input: "format('hello')", expectedOutput: "HELLO" },
        { input: "format(5)", expectedOutput: 10 },
      ],
      hints: [
        "Define overload signatures first",
        "Implement the actual function with union type",
      ],
    },
    {
      title: "Module Augmentation",
      slug: "typescript-module-augmentation",
      description: "Extend existing module types",
      instructions:
        "Augment the global Array interface to add a 'last' property that returns the last element.",
      languageId: tsId,
      topicId: advancedId,
      type: "challenge" as const,
      difficulty: "advanced" as const,
      points: 35,
      timeLimit: 30,
      starterCode:
        "declare global {\n  interface Array<T> {\n    last: T | undefined;\n  }\n}\n\n// Add the implementation\nObject.defineProperty(Array.prototype, 'last', {\n  get: function() {\n    // Return last element\n  }\n});",
      solution:
        "declare global {\n  interface Array<T> {\n    last: T | undefined;\n  }\n}\n\nObject.defineProperty(Array.prototype, 'last', {\n  get: function() {\n    return this[this.length - 1];\n  }\n});",
      testCases: [
        { input: "[1, 2, 3].last", expectedOutput: 3 },
        { input: "['a', 'b', 'c'].last", expectedOutput: "c" },
      ],
      hints: [
        "Use declare global for module augmentation",
        "Use Object.defineProperty for implementation",
      ],
    },
    {
      title: "Branded Types",
      slug: "typescript-branded-types",
      description: "Create branded types for type safety",
      instructions:
        "Create branded types for UserId and ProductId to prevent mixing them up, and functions that work with these types.",
      languageId: tsId,
      topicId: advancedId,
      type: "challenge" as const,
      difficulty: "advanced" as const,
      points: 30,
      timeLimit: 25,
      starterCode:
        "type UserId = string & { readonly __brand: 'UserId' };\ntype ProductId = string & { readonly __brand: 'ProductId' };\n\nfunction createUserId(id: string): UserId {\n  // Create branded UserId\n}\n\nfunction createProductId(id: string): ProductId {\n  // Create branded ProductId\n}\n\nfunction getUserById(id: UserId): string {\n  // Return user info\n}",
      solution:
        "type UserId = string & { readonly __brand: 'UserId' };\ntype ProductId = string & { readonly __brand: 'ProductId' };\n\nfunction createUserId(id: string): UserId {\n  return id as UserId;\n}\n\nfunction createProductId(id: string): ProductId {\n  return id as ProductId;\n}\n\nfunction getUserById(id: UserId): string {\n  return `User: ${id}`;\n}",
      testCases: [
        {
          input: "getUserById(createUserId('user123'))",
          expectedOutput: "User: user123",
        },
      ],
      hints: [
        "Use intersection types with unique brand property",
        "Use type assertions to create branded values",
      ],
    },
    {
      title: "Recursive Types",
      slug: "typescript-recursive-types",
      description: "Define recursive types for tree-like structures",
      instructions:
        "Create a recursive type 'TreeNode' for a binary tree and functions to traverse it.",
      languageId: tsId,
      topicId: advancedId,
      type: "challenge" as const,
      difficulty: "advanced" as const,
      points: 35,
      timeLimit: 30,
      starterCode:
        "type TreeNode<T> = {\n  value: T;\n  left?: TreeNode<T>;\n  right?: TreeNode<T>;\n};\n\nfunction inOrderTraversal<T>(node: TreeNode<T>): T[] {\n  // Return values in in-order traversal\n}",
      solution:
        "type TreeNode<T> = {\n  value: T;\n  left?: TreeNode<T>;\n  right?: TreeNode<T>;\n};\n\nfunction inOrderTraversal<T>(node: TreeNode<T>): T[] {\n  const result: T[] = [];\n  \n  if (node.left) {\n    result.push(...inOrderTraversal(node.left));\n  }\n  \n  result.push(node.value);\n  \n  if (node.right) {\n    result.push(...inOrderTraversal(node.right));\n  }\n  \n  return result;\n}",
      testCases: [
        {
          input:
            "inOrderTraversal({ value: 1, left: { value: 2 }, right: { value: 3 } })",
          expectedOutput: [2, 1, 3],
        },
      ],
      hints: [
        "Use optional properties for recursive references",
        "Use spread operator for array concatenation",
      ],
    },
    {
      title: "Template Literal Types Advanced",
      slug: "typescript-template-literal-advanced",
      description: "Advanced template literal type manipulation",
      instructions:
        "Create a type 'Path' that generates all possible paths in a nested object structure.",
      languageId: tsId,
      topicId: advancedId,
      type: "challenge" as const,
      difficulty: "advanced" as const,
      points: 40,
      timeLimit: 35,
      starterCode:
        "type Path<T> = T extends object\n  ? {\n      [K in keyof T]: K extends string\n        ? T[K] extends object\n          ? `${K}.${Path<T[K]>}`\n          : K\n        : never;\n    }[keyof T]\n  : never;\n\ninterface User {\n  name: string;\n  address: {\n    street: string;\n    city: string;\n  };\n}\n\ntype UserPath = Path<User>;",
      solution:
        "type Path<T> = T extends object\n  ? {\n      [K in keyof T]: K extends string\n        ? T[K] extends object\n          ? `${K}.${Path<T[K]>}`\n          : K\n        : never;\n    }[keyof T]\n  : never;\n\ninterface User {\n  name: string;\n  address: {\n    street: string;\n    city: string;\n  };\n}\n\ntype UserPath = Path<User>;",
      testCases: [
        {
          input: "type Test = UserPath",
          expectedOutput: "name | 'address.street' | 'address.city'",
        },
      ],
      hints: [
        "Use conditional types with extends",
        "Use template literals for path concatenation",
      ],
    },
    {
      title: "Advanced Generics",
      slug: "typescript-advanced-generics",
      description: "Complex generic type constraints and inference",
      instructions:
        "Create a generic function 'deepClone' that can clone any object deeply, preserving types.",
      languageId: tsId,
      topicId: genericsId,
      type: "challenge" as const,
      difficulty: "advanced" as const,
      points: 35,
      timeLimit: 30,
      starterCode:
        "function deepClone<T>(obj: T): T {\n  // Deep clone the object\n}",
      solution:
        "function deepClone<T>(obj: T): T {\n  if (obj === null || typeof obj !== 'object') {\n    return obj;\n  }\n  \n  if (obj instanceof Date) {\n    return new Date(obj.getTime()) as T;\n  }\n  \n  if (obj instanceof Array) {\n    return obj.map(item => deepClone(item)) as T;\n  }\n  \n  if (typeof obj === 'object') {\n    const cloned = {} as T;\n    for (const key in obj) {\n      if (obj.hasOwnProperty(key)) {\n        cloned[key] = deepClone(obj[key]);\n      }\n    }\n    return cloned;\n  }\n  \n  return obj;\n}",
      testCases: [
        {
          input: "deepClone({ name: 'Alice', age: 30 })",
          expectedOutput: { name: "Alice", age: 30 },
        },
        {
          input: "deepClone([1, 2, { nested: true }])",
          expectedOutput: [1, 2, { nested: true }],
        },
      ],
      hints: [
        "Handle primitive types first",
        "Handle special objects like Date",
        "Recursively clone nested objects",
      ],
    },
    {
      title: "Type Predicates",
      slug: "typescript-type-predicates",
      description: "Use type predicates for advanced type narrowing",
      instructions:
        "Create type predicates for different animal types and a function that processes them.",
      languageId: tsId,
      topicId: advancedId,
      type: "challenge" as const,
      difficulty: "advanced" as const,
      points: 30,
      timeLimit: 25,
      starterCode:
        "interface Dog {\n  type: 'dog';\n  breed: string;\n  bark(): string;\n}\n\ninterface Cat {\n  type: 'cat';\n  color: string;\n  meow(): string;\n}\n\ntype Animal = Dog | Cat;\n\nfunction isDog(animal: Animal): animal is Dog {\n  // Check if animal is a dog\n}\n\nfunction processAnimal(animal: Animal): string {\n  // Process based on type\n}",
      solution:
        "interface Dog {\n  type: 'dog';\n  breed: string;\n  bark(): string;\n}\n\ninterface Cat {\n  type: 'cat';\n  color: string;\n  meow(): string;\n}\n\ntype Animal = Dog | Cat;\n\nfunction isDog(animal: Animal): animal is Dog {\n  return animal.type === 'dog';\n}\n\nfunction processAnimal(animal: Animal): string {\n  if (isDog(animal)) {\n    return animal.bark();\n  } else {\n    return animal.meow();\n  }\n}",
      testCases: [
        {
          input:
            "processAnimal({ type: 'dog', breed: 'Labrador', bark: () => 'Woof!' })",
          expectedOutput: "Woof!",
        },
        {
          input:
            "processAnimal({ type: 'cat', color: 'black', meow: () => 'Meow!' })",
          expectedOutput: "Meow!",
        },
      ],
      hints: [
        "Use discriminated unions with type property",
        "Use type predicates for type narrowing",
      ],
    },
    {
      title: "Conditional Types with Inference",
      slug: "typescript-conditional-inference",
      description: "Use conditional types with type inference",
      instructions:
        "Create a type 'ReturnType' that extracts the return type of a function, and use it in a generic function.",
      languageId: tsId,
      topicId: advancedId,
      type: "challenge" as const,
      difficulty: "advanced" as const,
      points: 35,
      timeLimit: 30,
      starterCode:
        "type MyReturnType<T> = T extends (...args: any[]) => infer R ? R : never;\n\nfunction getFunctionResult<T extends (...args: any[]) => any>(\n  fn: T,\n  ...args: Parameters<T>\n): MyReturnType<T> {\n  // Call function and return result\n}",
      solution:
        "type MyReturnType<T> = T extends (...args: any[]) => infer R ? R : never;\n\nfunction getFunctionResult<T extends (...args: any[]) => any>(\n  fn: T,\n  ...args: Parameters<T>\n): MyReturnType<T> {\n  return fn(...args);\n}",
      testCases: [
        {
          input: "getFunctionResult((x: number) => x * 2, 5)",
          expectedOutput: 10,
        },
        {
          input:
            "getFunctionResult((a: string, b: string) => a + b, 'Hello', ' World')",
          expectedOutput: "Hello World",
        },
      ],
      hints: [
        "Use infer keyword in conditional types",
        "Use Parameters utility type for function arguments",
      ],
    },
    {
      title: "Mapped Types with Constraints",
      slug: "typescript-mapped-constraints",
      description: "Create mapped types with key constraints",
      instructions:
        "Create a type 'Getters' that converts object properties to getter methods, and a type 'Setters' for setter methods.",
      languageId: tsId,
      topicId: advancedId,
      type: "challenge" as const,
      difficulty: "advanced" as const,
      points: 35,
      timeLimit: 30,
      starterCode:
        "type Getters<T> = {\n  [K in keyof T as `get${Capitalize<string & K>}`]: () => T[K];\n};\n\ntype Setters<T> = {\n  [K in keyof T as `set${Capitalize<string & K>}`]: (value: T[K]) => void;\n};\n\ntype Accessors<T> = Getters<T> & Setters<T>;\n\ninterface User {\n  name: string;\n  age: number;\n}\n\ntype UserAccessors = Accessors<User>;",
      solution:
        "type Getters<T> = {\n  [K in keyof T as `get${Capitalize<string & K>}`]: () => T[K];\n};\n\ntype Setters<T> = {\n  [K in keyof T as `set${Capitalize<string & K>}`]: (value: T[K]) => void;\n};\n\ntype Accessors<T> = Getters<T> & Setters<T>;\n\ninterface User {\n  name: string;\n  age: number;\n}\n\ntype UserAccessors = Accessors<User>;",
      testCases: [
        {
          input: "type Test = UserAccessors",
          expectedOutput:
            "{ getName: () => string; getAge: () => number; setName: (value: string) => void; setAge: (value: number) => void; }",
        },
      ],
      hints: [
        "Use 'as' clause to rename keys",
        "Use Capitalize utility type",
        "Use template literal types",
      ],
    },
    {
      title: "Recursive Conditional Types",
      slug: "typescript-recursive-conditional",
      description:
        "Create recursive conditional types for complex transformations",
      instructions:
        "Create a type 'DeepReadonly' that makes all properties of an object deeply readonly.",
      languageId: tsId,
      topicId: advancedId,
      type: "challenge" as const,
      difficulty: "advanced" as const,
      points: 40,
      timeLimit: 35,
      starterCode:
        "type DeepReadonly<T> = {\n  readonly [P in keyof T]: T[P] extends object\n    ? DeepReadonly<T[P]>\n    : T[P];\n};\n\ninterface NestedObject {\n  level1: {\n    level2: {\n      value: string;\n    };\n  };\n}\n\ntype ReadonlyNested = DeepReadonly<NestedObject>;",
      solution:
        "type DeepReadonly<T> = {\n  readonly [P in keyof T]: T[P] extends object\n    ? DeepReadonly<T[P]>\n    : T[P];\n};\n\ninterface NestedObject {\n  level1: {\n    level2: {\n      value: string;\n    };\n  };\n}\n\ntype ReadonlyNested = DeepReadonly<NestedObject>;",
      testCases: [
        {
          input: "type Test = ReadonlyNested",
          expectedOutput:
            "{ readonly level1: { readonly level2: { readonly value: string; }; }; }",
        },
      ],
      hints: [
        "Use recursive conditional types",
        "Check if property extends object",
        "Apply readonly modifier",
      ],
    },
  ];

  const advancedJavaScriptExercises = [
    // Async Programming
    {
      title: "Promise.all with Error Handling",
      slug: "js-promise-all-error-handling",
      description:
        "Implement robust Promise.all with individual error handling",
      instructions:
        "Create a function 'promiseAllSettled' that returns results for all promises, whether they resolve or reject, with detailed error information.",
      languageId: jsId,
      topicId: asyncId,
      type: "challenge" as const,
      difficulty: "advanced" as const,
      points: 30,
      timeLimit: 25,
      starterCode:
        "function promiseAllSettled(promises) {\n  // Return array of results for all promises\n}",
      solution:
        "function promiseAllSettled(promises) {\n  return Promise.all(\n    promises.map(promise => \n      Promise.resolve(promise)\n        .then(value => ({ status: 'fulfilled', value }))\n        .catch(reason => ({ status: 'rejected', reason }))\n    )\n  );\n}",
      testCases: [
        {
          input:
            "promiseAllSettled([Promise.resolve(1), Promise.reject('error'), Promise.resolve(3)])",
          expectedOutput:
            "[{status: 'fulfilled', value: 1}, {status: 'rejected', reason: 'error'}, {status: 'fulfilled', value: 3}]",
        },
      ],
      hints: [
        "Use Promise.resolve to handle non-promise values",
        "Map each promise to a settled result",
        "Use then/catch for status tracking",
      ],
    },
    {
      title: "Async Generator with Backpressure",
      slug: "js-async-generator-backpressure",
      description: "Implement async generator with backpressure control",
      instructions:
        "Create an async generator that processes a large dataset with configurable batch size and delay to prevent memory overflow.",
      languageId: jsId,
      topicId: asyncId,
      type: "challenge" as const,
      difficulty: "advanced" as const,
      points: 35,
      timeLimit: 30,
      starterCode:
        "async function* processLargeDataset(data, batchSize = 100, delay = 0) {\n  // Process data in batches with delay\n}",
      solution:
        "async function* processLargeDataset(data, batchSize = 100, delay = 0) {\n  for (let i = 0; i < data.length; i += batchSize) {\n    const batch = data.slice(i, i + batchSize);\n    yield batch;\n    \n    if (delay > 0) {\n      await new Promise(resolve => setTimeout(resolve, delay));\n    }\n  }\n}",
      testCases: [
        {
          input:
            "(async () => { const gen = processLargeDataset([1,2,3,4,5], 2, 10); const results = []; for await (const batch of gen) results.push(batch); return results; })()",
          expectedOutput: "[[1,2], [3,4], [5]]",
        },
      ],
      hints: [
        "Use async generator syntax",
        "Process data in chunks",
        "Add delay between batches",
      ],
    },
    {
      title: "Custom Promise Implementation",
      slug: "js-custom-promise",
      description: "Implement a custom Promise class from scratch",
      instructions:
        "Create a MyPromise class that implements the Promise interface with then, catch, and static methods like resolve and reject.",
      languageId: jsId,
      topicId: asyncId,
      type: "challenge" as const,
      difficulty: "advanced" as const,
      points: 40,
      timeLimit: 35,
      starterCode:
        "class MyPromise {\n  constructor(executor) {\n    // Initialize promise state\n  }\n  \n  then(onFulfilled, onRejected) {\n    // Handle then method\n  }\n  \n  catch(onRejected) {\n    // Handle catch method\n  }\n  \n  static resolve(value) {\n    // Static resolve method\n  }\n  \n  static reject(reason) {\n    // Static reject method\n  }\n}",
      solution:
        "class MyPromise {\n  constructor(executor) {\n    this.state = 'pending';\n    this.value = undefined;\n    this.reason = undefined;\n    this.onFulfilledCallbacks = [];\n    this.onRejectedCallbacks = [];\n    \n    const resolve = (value) => {\n      if (this.state === 'pending') {\n        this.state = 'fulfilled';\n        this.value = value;\n        this.onFulfilledCallbacks.forEach(callback => callback(value));\n      }\n    };\n    \n    const reject = (reason) => {\n      if (this.state === 'pending') {\n        this.state = 'rejected';\n        this.reason = reason;\n        this.onRejectedCallbacks.forEach(callback => callback(reason));\n      }\n    };\n    \n    try {\n      executor(resolve, reject);\n    } catch (error) {\n      reject(error);\n    }\n  }\n  \n  then(onFulfilled, onRejected) {\n    return new MyPromise((resolve, reject) => {\n      const handleFulfilled = (value) => {\n        try {\n          const result = onFulfilled ? onFulfilled(value) : value;\n          resolve(result);\n        } catch (error) {\n          reject(error);\n        }\n      };\n      \n      const handleRejected = (reason) => {\n        try {\n          const result = onRejected ? onRejected(reason) : reason;\n          resolve(result);\n        } catch (error) {\n          reject(error);\n        }\n      };\n      \n      if (this.state === 'fulfilled') {\n        handleFulfilled(this.value);\n      } else if (this.state === 'rejected') {\n        handleRejected(this.reason);\n      } else {\n        this.onFulfilledCallbacks.push(handleFulfilled);\n        this.onRejectedCallbacks.push(handleRejected);\n      }\n    });\n  }\n  \n  catch(onRejected) {\n    return this.then(null, onRejected);\n  }\n  \n  static resolve(value) {\n    return new MyPromise(resolve => resolve(value));\n  }\n  \n  static reject(reason) {\n    return new MyPromise((resolve, reject) => reject(reason));\n  }\n}",
      testCases: [
        {
          input: "new MyPromise(resolve => resolve(42)).then(val => val * 2)",
          expectedOutput: "Promise that resolves to 84",
        },
        {
          input: "MyPromise.resolve('hello').then(val => val.toUpperCase())",
          expectedOutput: "Promise that resolves to 'HELLO'",
        },
      ],
      hints: [
        "Track promise state (pending, fulfilled, rejected)",
        "Store callbacks for later execution",
        "Handle both synchronous and asynchronous execution",
      ],
    },
    // Functional Programming
    {
      title: "Monad Implementation",
      slug: "js-monad-implementation",
      description: "Implement Maybe monad for safe value handling",
      instructions:
        "Create a Maybe monad that can represent either a value (Just) or nothing (Nothing) with map, flatMap, and filter methods.",
      languageId: jsId,
      topicId: functionalId,
      type: "challenge" as const,
      difficulty: "advanced" as const,
      points: 40,
      timeLimit: 35,
      starterCode:
        "class Maybe {\n  constructor(value) {\n    this.value = value;\n  }\n  \n  static just(value) {\n    // Create Just instance\n  }\n  \n  static nothing() {\n    // Create Nothing instance\n  }\n  \n  map(fn) {\n    // Apply function if value exists\n  }\n  \n  flatMap(fn) {\n    // Flatten nested Maybe\n  }\n  \n  filter(predicate) {\n    // Filter based on predicate\n  }\n  \n  getOrElse(defaultValue) {\n    // Get value or default\n  }\n}",
      solution:
        "class Maybe {\n  constructor(value) {\n    this.value = value;\n  }\n  \n  static just(value) {\n    return new Maybe(value);\n  }\n  \n  static nothing() {\n    return new Maybe(null);\n  }\n  \n  map(fn) {\n    return this.value !== null && this.value !== undefined\n      ? Maybe.just(fn(this.value))\n      : Maybe.nothing();\n  }\n  \n  flatMap(fn) {\n    return this.value !== null && this.value !== undefined\n      ? fn(this.value)\n      : Maybe.nothing();\n  }\n  \n  filter(predicate) {\n    return this.value !== null && this.value !== undefined && predicate(this.value)\n      ? Maybe.just(this.value)\n      : Maybe.nothing();\n  }\n  \n  getOrElse(defaultValue) {\n    return this.value !== null && this.value !== undefined\n      ? this.value\n      : defaultValue;\n  }\n}",
      testCases: [
        {
          input: "Maybe.just(5).map(x => x * 2).getOrElse(0)",
          expectedOutput: 10,
        },
        {
          input: "Maybe.nothing().map(x => x * 2).getOrElse(0)",
          expectedOutput: 0,
        },
        {
          input: "Maybe.just(5).filter(x => x > 3).getOrElse(0)",
          expectedOutput: 5,
        },
      ],
      hints: [
        "Use static factory methods",
        "Check for null/undefined values",
        "Return new Maybe instances for chaining",
      ],
    },
    {
      title: "Currying with Partial Application",
      slug: "js-currying-partial",
      description: "Implement advanced currying with partial application",
      instructions:
        "Create a curry function that can handle both currying and partial application, with support for placeholder values.",
      languageId: jsId,
      topicId: functionalId,
      type: "challenge" as const,
      difficulty: "advanced" as const,
      points: 35,
      timeLimit: 30,
      starterCode:
        "const _ = Symbol('placeholder');\n\nfunction curry(fn, arity = fn.length) {\n  // Return curried function\n}\n\nfunction partial(fn, ...args) {\n  // Return partially applied function\n}",
      solution:
        "const _ = Symbol('placeholder');\n\nfunction curry(fn, arity = fn.length) {\n  return function curried(...args) {\n    if (args.length >= arity && !args.includes(_)) {\n      return fn.apply(this, args);\n    }\n    return function(...nextArgs) {\n      const combinedArgs = args.map(arg => arg === _ ? nextArgs.shift() : arg);\n      return curried.apply(this, combinedArgs.concat(nextArgs));\n    };\n  };\n}\n\nfunction partial(fn, ...args) {\n  return function(...nextArgs) {\n    const combinedArgs = args.map(arg => arg === _ ? nextArgs.shift() : arg);\n    return fn.apply(this, combinedArgs.concat(nextArgs));\n  };\n}",
      testCases: [
        {
          input: "const add = curry((a, b, c) => a + b + c); add(1)(2)(3)",
          expectedOutput: 6,
        },
        {
          input:
            "const multiply = (a, b) => a * b; partial(multiply, _, 5)(10)",
          expectedOutput: 50,
        },
      ],
      hints: [
        "Track argument count and placeholders",
        "Use Symbol for placeholder",
        "Handle both currying and partial application",
      ],
    },
    {
      title: "Lazy Evaluation with Generators",
      slug: "js-lazy-evaluation",
      description: "Implement lazy evaluation using generators",
      instructions:
        "Create a lazy evaluation system that can chain operations without executing them until needed, with support for infinite sequences.",
      languageId: jsId,
      topicId: functionalId,
      type: "challenge" as const,
      difficulty: "advanced" as const,
      points: 40,
      timeLimit: 35,
      starterCode:
        "class LazySequence {\n  constructor(generator) {\n    this.generator = generator;\n  }\n  \n  map(fn) {\n    // Return new lazy sequence with mapped values\n  }\n  \n  filter(predicate) {\n    // Return new lazy sequence with filtered values\n  }\n  \n  take(n) {\n    // Take first n values\n  }\n  \n  toArray() {\n    // Convert to array\n  }\n  \n  static range(start, end) {\n    // Create range sequence\n  }\n  \n  static infinite(fn) {\n    // Create infinite sequence\n  }\n}",
      solution:
        "class LazySequence {\n  constructor(generator) {\n    this.generator = generator;\n  }\n  \n  map(fn) {\n    return new LazySequence(function* () {\n      for (const value of this.generator()) {\n        yield fn(value);\n      }\n    }.bind(this));\n  }\n  \n  filter(predicate) {\n    return new LazySequence(function* () {\n      for (const value of this.generator()) {\n        if (predicate(value)) {\n          yield value;\n        }\n      }\n    }.bind(this));\n  }\n  \n  take(n) {\n    return new LazySequence(function* () {\n      let count = 0;\n      for (const value of this.generator()) {\n        if (count >= n) break;\n        yield value;\n        count++;\n      }\n    }.bind(this));\n  }\n  \n  toArray() {\n    return Array.from(this.generator());\n  }\n  \n  static range(start, end) {\n    return new LazySequence(function* () {\n      for (let i = start; i < end; i++) {\n        yield i;\n      }\n    });\n  }\n  \n  static infinite(fn) {\n    return new LazySequence(function* () {\n      let i = 0;\n      while (true) {\n        yield fn(i++);\n      }\n    });\n  }\n}",
      testCases: [
        {
          input:
            "LazySequence.range(1, 6).map(x => x * 2).filter(x => x > 5).toArray()",
          expectedOutput: "[6, 8, 10]",
        },
        {
          input: "LazySequence.infinite(x => x * x).take(5).toArray()",
          expectedOutput: "[0, 1, 4, 9, 16]",
        },
      ],
      hints: [
        "Use generator functions for lazy evaluation",
        "Chain operations without executing",
        "Use bind to maintain context",
      ],
    },
    // Performance & Optimization
    {
      title: "Memoization with WeakMap",
      slug: "js-memoization-weakmap",
      description:
        "Implement advanced memoization using WeakMap for object keys",
      instructions:
        "Create a memoization function that can handle object arguments using WeakMap and has configurable cache size limits.",
      languageId: jsId,
      topicId: performanceId,
      type: "challenge" as const,
      difficulty: "advanced" as const,
      points: 35,
      timeLimit: 30,
      starterCode:
        "function memoize(fn, options = {}) {\n  const { maxSize = 100, keyGenerator = JSON.stringify } = options;\n  \n  // Implement memoization with WeakMap and Map\n}",
      solution:
        "function memoize(fn, options = {}) {\n  const { maxSize = 100, keyGenerator = JSON.stringify } = options;\n  const cache = new Map();\n  const weakCache = new WeakMap();\n  \n  return function(...args) {\n    let key;\n    let useWeakMap = false;\n    \n    // Check if all args are objects (use WeakMap)\n    if (args.length === 1 && typeof args[0] === 'object' && args[0] !== null) {\n      key = args[0];\n      useWeakMap = true;\n    } else {\n      key = keyGenerator(args);\n    }\n    \n    if (useWeakMap) {\n      if (weakCache.has(key)) {\n        return weakCache.get(key);\n      }\n    } else {\n      if (cache.has(key)) {\n        return cache.get(key);\n      }\n    }\n    \n    const result = fn.apply(this, args);\n    \n    if (useWeakMap) {\n      weakCache.set(key, result);\n    } else {\n      if (cache.size >= maxSize) {\n        const firstKey = cache.keys().next().value;\n        cache.delete(firstKey);\n      }\n      cache.set(key, result);\n    }\n    \n    return result;\n  };\n}",
      testCases: [
        {
          input:
            "const memoizedAdd = memoize((a, b) => a + b); [memoizedAdd(1, 2), memoizedAdd(1, 2)]",
          expectedOutput: "[3, 3]",
        },
        {
          input:
            "const memoizedProcess = memoize(obj => obj.value * 2); const obj = {value: 5}; [memoizedProcess(obj), memoizedProcess(obj)]",
          expectedOutput: "[10, 10]",
        },
      ],
      hints: [
        "Use WeakMap for object keys",
        "Use Map for primitive keys",
        "Implement cache size limits",
      ],
    },
    {
      title: "Virtual Scrolling Implementation",
      slug: "js-virtual-scrolling",
      description: "Implement virtual scrolling for large datasets",
      instructions:
        "Create a virtual scrolling component that only renders visible items in a large list, with smooth scrolling and dynamic height support.",
      languageId: jsId,
      topicId: performanceId,
      type: "challenge" as const,
      difficulty: "advanced" as const,
      points: 40,
      timeLimit: 35,
      starterCode:
        "class VirtualScroller {\n  constructor(container, items, itemHeight, renderItem) {\n    this.container = container;\n    this.items = items;\n    this.itemHeight = itemHeight;\n    this.renderItem = renderItem;\n    this.visibleStart = 0;\n    this.visibleEnd = 0;\n    this.scrollTop = 0;\n    \n    this.init();\n  }\n  \n  init() {\n    // Initialize virtual scrolling\n  }\n  \n  updateVisibleItems() {\n    // Calculate and render visible items\n  }\n  \n  handleScroll() {\n    // Handle scroll events\n  }\n}",
      solution:
        "class VirtualScroller {\n  constructor(container, items, itemHeight, renderItem) {\n    this.container = container;\n    this.items = items;\n    this.itemHeight = itemHeight;\n    this.renderItem = renderItem;\n    this.visibleStart = 0;\n    this.visibleEnd = 0;\n    this.scrollTop = 0;\n    \n    this.init();\n  }\n  \n  init() {\n    this.container.style.height = `${this.items.length * this.itemHeight}px`;\n    this.container.style.overflow = 'auto';\n    this.container.style.position = 'relative';\n    \n    this.viewport = document.createElement('div');\n    this.viewport.style.position = 'absolute';\n    this.viewport.style.top = '0';\n    this.viewport.style.left = '0';\n    this.viewport.style.width = '100%';\n    this.container.appendChild(this.viewport);\n    \n    this.container.addEventListener('scroll', () => this.handleScroll());\n    this.updateVisibleItems();\n  }\n  \n  updateVisibleItems() {\n    const containerHeight = this.container.clientHeight;\n    const scrollTop = this.container.scrollTop;\n    \n    this.visibleStart = Math.floor(scrollTop / this.itemHeight);\n    this.visibleEnd = Math.min(\n      this.visibleStart + Math.ceil(containerHeight / this.itemHeight) + 1,\n      this.items.length\n    );\n    \n    this.viewport.style.top = `${this.visibleStart * this.itemHeight}px`;\n    this.viewport.style.height = `${(this.visibleEnd - this.visibleStart) * this.itemHeight}px`;\n    \n    this.viewport.innerHTML = '';\n    for (let i = this.visibleStart; i < this.visibleEnd; i++) {\n      const item = document.createElement('div');\n      item.style.height = `${this.itemHeight}px`;\n      item.innerHTML = this.renderItem(this.items[i], i);\n      this.viewport.appendChild(item);\n    }\n  }\n  \n  handleScroll() {\n    this.updateVisibleItems();\n  }\n}",
      testCases: [
        {
          input:
            "const scroller = new VirtualScroller(container, Array.from({length: 10000}, (_, i) => i), 50, (item, index) => `Item ${item}`)",
          expectedOutput: "Virtual scroller instance",
        },
      ],
      hints: [
        "Calculate visible range based on scroll position",
        "Only render visible items",
        "Use absolute positioning for viewport",
      ],
    },
    // Design Patterns
    {
      title: "Observer Pattern with WeakRef",
      slug: "js-observer-weakref",
      description: "Implement Observer pattern with memory leak prevention",
      instructions:
        "Create an Observable class that uses WeakRef to prevent memory leaks when observers are garbage collected.",
      languageId: jsId,
      topicId: patternsId,
      type: "challenge" as const,
      difficulty: "advanced" as const,
      points: 35,
      timeLimit: 30,
      starterCode:
        "class Observable {\n  constructor() {\n    this.observers = new Set();\n  }\n  \n  subscribe(observer) {\n    // Add observer with WeakRef\n  }\n  \n  unsubscribe(observer) {\n    // Remove observer\n  }\n  \n  notify(data) {\n    // Notify all valid observers\n  }\n  \n  cleanup() {\n    // Remove dead references\n  }\n}",
      solution:
        "class Observable {\n  constructor() {\n    this.observers = new Set();\n  }\n  \n  subscribe(observer) {\n    const weakRef = new WeakRef(observer);\n    this.observers.add(weakRef);\n    \n    return {\n      unsubscribe: () => {\n        for (const ref of this.observers) {\n          if (ref === weakRef) {\n            this.observers.delete(ref);\n            break;\n          }\n        }\n      }\n    };\n  }\n  \n  unsubscribe(observer) {\n    for (const ref of this.observers) {\n      const obs = ref.deref();\n      if (obs === observer) {\n        this.observers.delete(ref);\n        break;\n      }\n    }\n  }\n  \n  notify(data) {\n    this.cleanup();\n    \n    for (const ref of this.observers) {\n      const observer = ref.deref();\n      if (observer) {\n        try {\n          observer(data);\n        } catch (error) {\n          console.error('Observer error:', error);\n        }\n      }\n    }\n  }\n  \n  cleanup() {\n    for (const ref of this.observers) {\n      if (!ref.deref()) {\n        this.observers.delete(ref);\n      }\n    }\n  }\n}",
      testCases: [
        {
          input:
            "const observable = new Observable(); const subscription = observable.subscribe(data => console.log(data)); observable.notify('test'); subscription.unsubscribe();",
          expectedOutput: "test",
        },
      ],
      hints: [
        "Use WeakRef to hold observer references",
        "Check if references are still valid",
        "Clean up dead references regularly",
      ],
    },
    {
      title: "Command Pattern with Undo/Redo",
      slug: "js-command-pattern-undo",
      description: "Implement Command pattern with undo/redo functionality",
      instructions:
        "Create a Command pattern implementation that supports undo/redo operations with a command history manager.",
      languageId: jsId,
      topicId: patternsId,
      type: "challenge" as const,
      difficulty: "advanced" as const,
      points: 40,
      timeLimit: 35,
      starterCode:
        "class Command {\n  constructor(execute, undo) {\n    this.execute = execute;\n    this.undo = undo;\n  }\n}\n\nclass CommandManager {\n  constructor() {\n    this.history = [];\n    this.currentIndex = -1;\n  }\n  \n  execute(command) {\n    // Execute command and add to history\n  }\n  \n  undo() {\n    // Undo last command\n  }\n  \n  redo() {\n    // Redo next command\n  }\n  \n  canUndo() {\n    // Check if undo is possible\n  }\n  \n  canRedo() {\n    // Check if redo is possible\n  }\n}",
      solution:
        "class Command {\n  constructor(execute, undo) {\n    this.execute = execute;\n    this.undo = undo;\n  }\n}\n\nclass CommandManager {\n  constructor() {\n    this.history = [];\n    this.currentIndex = -1;\n  }\n  \n  execute(command) {\n    // Remove any commands after current index\n    this.history = this.history.slice(0, this.currentIndex + 1);\n    \n    // Execute command\n    const result = command.execute();\n    \n    // Add to history\n    this.history.push(command);\n    this.currentIndex++;\n    \n    return result;\n  }\n  \n  undo() {\n    if (!this.canUndo()) {\n      throw new Error('Nothing to undo');\n    }\n    \n    const command = this.history[this.currentIndex];\n    const result = command.undo();\n    this.currentIndex--;\n    \n    return result;\n  }\n  \n  redo() {\n    if (!this.canRedo()) {\n      throw new Error('Nothing to redo');\n    }\n    \n    this.currentIndex++;\n    const command = this.history[this.currentIndex];\n    const result = command.execute();\n    \n    return result;\n  }\n  \n  canUndo() {\n    return this.currentIndex >= 0;\n  }\n  \n  canRedo() {\n    return this.currentIndex < this.history.length - 1;\n  }\n}",
      testCases: [
        {
          input:
            "const manager = new CommandManager(); const addCommand = new Command(() => 5 + 3, () => 8 - 3); manager.execute(addCommand); manager.undo()",
          expectedOutput: 5,
        },
      ],
      hints: [
        "Maintain history array and current index",
        "Remove future commands when executing new ones",
        "Check bounds before undo/redo",
      ],
    },
    {
      title: "Proxy-based Reactive System",
      slug: "js-proxy-reactive",
      description: "Create reactive system using Proxy for automatic updates",
      instructions:
        "Implement a reactive system that automatically triggers callbacks when object properties change, using Proxy for deep reactivity.",
      languageId: jsId,
      topicId: patternsId,
      type: "challenge" as const,
      difficulty: "advanced" as const,
      points: 40,
      timeLimit: 35,
      starterCode:
        "class ReactiveSystem {\n  constructor() {\n    this.callbacks = new Map();\n    this.proxies = new WeakMap();\n  }\n  \n  reactive(obj) {\n    // Create reactive proxy\n  }\n  \n  watch(obj, callback) {\n    // Watch for changes\n  }\n  \n  unwatch(obj, callback) {\n    // Stop watching\n  }\n  \n  createProxy(obj, path = '') {\n    // Create deep proxy\n  }\n}",
      solution:
        "class ReactiveSystem {\n  constructor() {\n    this.callbacks = new Map();\n    this.proxies = new WeakMap();\n  }\n  \n  reactive(obj) {\n    if (this.proxies.has(obj)) {\n      return this.proxies.get(obj);\n    }\n    \n    const proxy = this.createProxy(obj);\n    this.proxies.set(obj, proxy);\n    return proxy;\n  }\n  \n  watch(obj, callback) {\n    if (!this.callbacks.has(obj)) {\n      this.callbacks.set(obj, new Set());\n    }\n    this.callbacks.get(obj).add(callback);\n  }\n  \n  unwatch(obj, callback) {\n    if (this.callbacks.has(obj)) {\n      this.callbacks.get(obj).delete(callback);\n    }\n  }\n  \n  createProxy(obj, path = '') {\n    if (typeof obj !== 'object' || obj === null) {\n      return obj;\n    }\n    \n    return new Proxy(obj, {\n      set: (target, property, value) => {\n        const oldValue = target[property];\n        target[property] = value;\n        \n        // Trigger callbacks\n        this.triggerCallbacks(target, property, value, oldValue, path);\n        \n        return true;\n      },\n      get: (target, property) => {\n        const value = target[property];\n        \n        if (typeof value === 'object' && value !== null) {\n          return this.createProxy(value, path ? `${path}.${property}` : property);\n        }\n        \n        return value;\n      }\n    });\n  }\n  \n  triggerCallbacks(obj, property, newValue, oldValue, path) {\n    const fullPath = path ? `${path}.${property}` : property;\n    \n    if (this.callbacks.has(obj)) {\n      this.callbacks.get(obj).forEach(callback => {\n        callback(property, newValue, oldValue, fullPath);\n      });\n    }\n  }\n}",
      testCases: [
        {
          input:
            "const system = new ReactiveSystem(); const obj = system.reactive({ count: 0 }); system.watch(obj, (prop, newVal, oldVal) => console.log(`${prop}: ${oldVal} -> ${newVal}`)); obj.count = 5",
          expectedOutput: "count: 0 -> 5",
        },
      ],
      hints: [
        "Use Proxy to intercept property access",
        "Create deep proxies for nested objects",
        "Maintain callback registry",
      ],
    },
  ];

  const { inserted: tsInserted } = await insertExercises(
    db,
    typeScriptExercises
  );
  const { inserted: jsInserted } = await insertExercises(
    db,
    advancedJavaScriptExercises
  );

  return { tsInserted, jsInserted };
}

// Allow running directly via tsx
if (require.main === module) {
  insertTypeScriptAndAdvancedExercises()
    .then((r) => {
      console.log(
        `✅ Inserted TypeScript: ${r.tsInserted}, Advanced JS: ${r.jsInserted}`
      );
      process.exit(0);
    })
    .catch((e) => {
      console.error("💥 Insert failed:", e);
      process.exit(1);
    });
}
