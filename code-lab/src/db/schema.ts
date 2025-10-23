import { nanoid } from "nanoid";
import {
  pgTable,
  text,
  timestamp,
  boolean,
  pgEnum,
  integer,
  json,
  unique,
} from "drizzle-orm/pg-core";

// ============================================================================
// ENUMS
// ============================================================================

export const user_role = pgEnum("user_role", ["user", "admin"]);

export const user_plan = pgEnum("user_plan", [
  "free",
  "trial",
  "pro",
  "enterprise",
  "team",
  "admin",
]);

export const difficulty_level = pgEnum("difficulty_level", [
  "beginner",
  "intermediate",
  "advanced",
]);

export const language_type = pgEnum("language_type", [
  "javascript",
  "typescript",
  "python",
  "java",
  "cpp",
  "csharp",
  "go",
  "rust",
]);

export const exercise_type = pgEnum("exercise_type", [
  "practice",
  "challenge",
  "quiz",
  "theory",
]);

export const submission_status = pgEnum("submission_status", [
  "pending",
  "running",
  "passed",
  "failed",
  "error",
]);

// ============================================================================
// AUTHENTICATION & USER MANAGEMENT
// ============================================================================

export const user = pgTable("user", {
  id: text("id").primaryKey(),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  password: text("password").notNull(),
  emailVerified: boolean("email_verified")
    .$defaultFn(() => false)
    .notNull(),
  image: text("image"),
  role: user_role("role").notNull().default("user"),
  plan: user_plan("plan").notNull().default("free"),
  isActive: boolean("is_active").notNull().default(true),
  createdAt: timestamp("created_at")
    .$defaultFn(() => /* @__PURE__ */ new Date())
    .notNull(),
  updatedAt: timestamp("updated_at")
    .$defaultFn(() => /* @__PURE__ */ new Date())
    .notNull(),
});

export const session = pgTable("session", {
  id: text("id").primaryKey(),
  expiresAt: timestamp("expires_at").notNull(),
  token: text("token").notNull().unique(),
  createdAt: timestamp("created_at").notNull(),
  updatedAt: timestamp("updated_at").notNull(),
  ipAddress: text("ip_address"),
  userAgent: text("user_agent"),
  userId: text("user_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
});

export const account = pgTable("account", {
  id: text("id").primaryKey(),
  accountId: text("account_id").notNull(),
  providerId: text("provider_id").notNull(),
  userId: text("user_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
  accessToken: text("access_token"),
  refreshToken: text("refresh_token"),
  idToken: text("id_token"),
  refreshTokenExpiresAt: timestamp("refresh_token_expires_at"),
  scope: text("scope"),
  password: text("password"),
  createdAt: timestamp("created_at").notNull(),
  updatedAt: timestamp("updated_at").notNull(),
});

export const verification = pgTable("verification", {
  id: text("id").primaryKey(),
  identifier: text("identifier").notNull(),
  value: text("value").notNull(),
  expiresAt: timestamp("expires_at").notNull(),
  createdAt: timestamp("created_at").$defaultFn(
    () => /* @__PURE__ */ new Date()
  ),
  updatedAt: timestamp("updated_at").$defaultFn(
    () => /* @__PURE__ */ new Date()
  ),
});

// ============================================================================
// CODE PRACTICE & LEARNING THEORY
// ============================================================================

// Programming Languages
export const language = pgTable("language", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => nanoid()),
  name: text("name").notNull().unique(),
  type: language_type("type").notNull(),
  version: text("version"),
  description: text("description"),
  icon: text("icon"),
  color: text("color"),
  isActive: boolean("is_active").notNull().default(true),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

// Topics/Categories for exercises
export const topic = pgTable("topic", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => nanoid()),
  name: text("name").notNull(),
  slug: text("slug").notNull().unique(),
  description: text("description"),
  icon: text("icon"),
  color: text("color"),
  parentId: text("parent_id"),
  isActive: boolean("is_active").notNull().default(true),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

// Code Exercises
export const exercise = pgTable("exercise", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => nanoid()),
  title: text("title").notNull(),
  slug: text("slug").notNull().unique(),
  description: text("description").notNull(),
  instructions: text("instructions").notNull(),
  languageId: text("language_id")
    .notNull()
    .references(() => language.id, { onDelete: "cascade" }),
  topicId: text("topic_id")
    .notNull()
    .references(() => topic.id, { onDelete: "cascade" }),
  type: exercise_type("type").notNull(),
  difficulty: difficulty_level("difficulty").notNull(),
  points: integer("points").notNull().default(10),
  timeLimit: integer("time_limit"), // in minutes
  starterCode: text("starter_code"),
  solution: text("solution"),
  testCases: json("test_cases").$type<
    {
      input: any;
      expectedOutput: any;
      description?: string;
    }[]
  >(),
  hints: json("hints").$type<string[]>(),
  isActive: boolean("is_active").notNull().default(true),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

// User Submissions
export const submission = pgTable(
  "submission",
  {
    id: text("id")
      .primaryKey()
      .$defaultFn(() => nanoid()),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    exerciseId: text("exercise_id")
      .notNull()
      .references(() => exercise.id, { onDelete: "cascade" }),
    code: text("code").notNull(),
    language: text("language").notNull(),
    status: submission_status("status").notNull().default("pending"),
    testResults: json("test_results").$type<{
      passed: number;
      total: number;
      details: {
        testCase: number;
        passed: boolean;
        input: any;
        expectedOutput: any;
        actualOutput: any;
        error?: string;
      }[];
    }>(),
    score: integer("score").notNull().default(0),
    isCompleted: boolean("is_completed").notNull().default(false),
    executionTime: integer("execution_time"), // in milliseconds
    memoryUsage: integer("memory_usage"), // in bytes
    errorMessage: text("error_message"),
    submittedAt: timestamp("submitted_at").notNull().defaultNow(),
    completedAt: timestamp("completed_at"),
  },
  (table) => ({
    // Unique constraint: each user can only have one submission per exercise
    userExerciseUnique: unique("user_exercise_unique").on(
      table.userId,
      table.exerciseId
    ),
  })
);

// User Progress
export const user_progress = pgTable("user_progress", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => nanoid()),
  userId: text("user_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
  exerciseId: text("exercise_id")
    .notNull()
    .references(() => exercise.id, { onDelete: "cascade" }),
  isCompleted: boolean("is_completed").notNull().default(false),
  completedAt: timestamp("completed_at"),
  attempts: integer("attempts").notNull().default(0),
  bestScore: integer("best_score").notNull().default(0),
  lastSubmittedAt: timestamp("last_submitted_at"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

// Learning Theory Articles
export const theory_article = pgTable("theory_article", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => nanoid()),
  title: text("title").notNull(),
  slug: text("slug").notNull().unique(),
  content: text("content").notNull(),
  excerpt: text("excerpt"),
  languageId: text("language_id").references(() => language.id, {
    onDelete: "cascade",
  }),
  topicId: text("topic_id").references(() => topic.id, { onDelete: "cascade" }),
  difficulty: difficulty_level("difficulty").notNull(),
  readingTime: integer("reading_time"), // in minutes
  tags: json("tags").$type<string[]>(),
  isPublished: boolean("is_published").notNull().default(false),
  publishedAt: timestamp("published_at"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

// User Reading Progress
export const reading_progress = pgTable("reading_progress", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => nanoid()),
  userId: text("user_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
  articleId: text("article_id")
    .notNull()
    .references(() => theory_article.id, { onDelete: "cascade" }),
  isCompleted: boolean("is_completed").notNull().default(false),
  completedAt: timestamp("completed_at"),
  readingTime: integer("reading_time"), // in seconds
  lastReadAt: timestamp("last_read_at").notNull().defaultNow(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

// User Statistics
export const user_stats = pgTable("user_stats", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => nanoid()),
  userId: text("user_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" })
    .unique(),
  totalExercisesCompleted: integer("total_exercises_completed")
    .notNull()
    .default(0),
  totalArticlesRead: integer("total_articles_read").notNull().default(0),
  totalPointsEarned: integer("total_points_earned").notNull().default(0),
  currentStreak: integer("current_streak").notNull().default(0),
  longestStreak: integer("longest_streak").notNull().default(0),
  languagesLearned: json("languages_learned").$type<string[]>(),
  topicsMastered: json("topics_mastered").$type<string[]>(),
  lastActivityAt: timestamp("last_activity_at"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});
