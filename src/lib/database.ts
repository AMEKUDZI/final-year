import Database from 'better-sqlite3';
import { courses } from '../data/courses';
import { quizzes } from '../data/quizzes';
import { generateId } from './auth';

export interface User {
  id: string;
  name: string;
  email: string;
  password_hash: string;
  created_at: string;
}

export interface UserProgress {
  user_id: string;
  course_id: string;
  progress: number;
  updated_at: string;
}

export interface QuizScore {
  id: string;
  user_id: string;
  quiz_id: string;
  score: number;
  completed_at: string;
}

class DatabaseManager {
  private db: Database.Database;

  constructor() {
    this.db = new Database('smartstudy.db');
    this.initializeTables();
    this.seedData();
  }

  private initializeTables() {
    // Users table
    this.db.exec(`
      CREATE TABLE IF NOT EXISTS users (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        email TEXT UNIQUE NOT NULL,
        password_hash TEXT NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // User progress table
    this.db.exec(`
      CREATE TABLE IF NOT EXISTS user_progress (
        user_id TEXT,
        course_id TEXT,
        progress REAL DEFAULT 0,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        PRIMARY KEY (user_id, course_id),
        FOREIGN KEY (user_id) REFERENCES users(id)
      )
    `);

    // Quiz scores table
    this.db.exec(`
      CREATE TABLE IF NOT EXISTS quiz_scores (
        id TEXT PRIMARY KEY,
        user_id TEXT,
        quiz_id TEXT,
        score INTEGER,
        completed_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id)
      )
    `);

    // Courses table
    this.db.exec(`
      CREATE TABLE IF NOT EXISTS courses (
        id TEXT PRIMARY KEY,
        title TEXT NOT NULL,
        description TEXT,
        lessons_data TEXT
      )
    `);

    // Quizzes table
    this.db.exec(`
      CREATE TABLE IF NOT EXISTS quizzes (
        id TEXT PRIMARY KEY,
        title TEXT NOT NULL,
        description TEXT,
        questions_data TEXT
      )
    `);

    // Password reset tokens table
    this.db.exec(`
      CREATE TABLE IF NOT EXISTS password_reset_tokens (
        id TEXT PRIMARY KEY,
        user_id TEXT,
        token TEXT UNIQUE,
        expires_at DATETIME,
        used BOOLEAN DEFAULT FALSE,
        FOREIGN KEY (user_id) REFERENCES users(id)
      )
    `);
  }

  private seedData() {
    // Seed courses
    const insertCourse = this.db.prepare(`
      INSERT OR REPLACE INTO courses (id, title, description, lessons_data)
      VALUES (?, ?, ?, ?)
    `);

    Object.entries(courses).forEach(([id, course]) => {
      insertCourse.run(id, course.title, course.description, JSON.stringify(course.lessons));
    });

    // Seed quizzes
    const insertQuiz = this.db.prepare(`
      INSERT OR REPLACE INTO quizzes (id, title, description, questions_data)
      VALUES (?, ?, ?, ?)
    `);

    Object.entries(quizzes).forEach(([id, quiz]) => {
      insertQuiz.run(id, quiz.title, quiz.description, JSON.stringify(quiz.questions));
    });
  }

  // User methods
  createUser(id: string, name: string, email: string, passwordHash: string): User {
    const stmt = this.db.prepare(`
      INSERT INTO users (id, name, email, password_hash)
      VALUES (?, ?, ?, ?)
    `);
    stmt.run(id, name, email, passwordHash);
    return this.getUserById(id)!;
  }

  getUserByEmail(email: string): User | null {
    const stmt = this.db.prepare('SELECT * FROM users WHERE email = ?');
    return stmt.get(email) as User | null;
  }

  getUserById(id: string): User | null {
    const stmt = this.db.prepare('SELECT * FROM users WHERE id = ?');
    return stmt.get(id) as User | null;
  }

  // Progress methods
  updateProgress(userId: string, courseId: string, progress: number) {
    const stmt = this.db.prepare(`
      INSERT OR REPLACE INTO user_progress (user_id, course_id, progress, updated_at)
      VALUES (?, ?, ?, CURRENT_TIMESTAMP)
    `);
    stmt.run(userId, courseId, progress);
  }

  getUserProgress(userId: string): Record<string, number> {
    const stmt = this.db.prepare('SELECT course_id, progress FROM user_progress WHERE user_id = ?');
    const rows = stmt.all(userId) as { course_id: string; progress: number }[];
    return rows.reduce((acc, row) => {
      acc[row.course_id] = row.progress;
      return acc;
    }, {} as Record<string, number>);
  }

  // Quiz score methods
  addQuizScore(userId: string, quizId: string, score: number) {
    const id = Date.now().toString() + Math.random().toString(36).substr(2, 9);
    const stmt = this.db.prepare(`
      INSERT INTO quiz_scores (id, user_id, quiz_id, score)
      VALUES (?, ?, ?, ?)
    `);
    stmt.run(id, userId, quizId, score);
  }

  getUserQuizScores(userId: string): Record<string, number[]> {
    const stmt = this.db.prepare('SELECT quiz_id, score FROM quiz_scores WHERE user_id = ? ORDER BY completed_at');
    const rows = stmt.all(userId) as { quiz_id: string; score: number }[];
    return rows.reduce((acc, row) => {
      if (!acc[row.quiz_id]) acc[row.quiz_id] = [];
      acc[row.quiz_id].push(row.score);
      return acc;
    }, {} as Record<string, number[]>);
  }

  // Password reset methods
  createResetToken(userId: string): string {
    const token = Date.now().toString() + Math.random().toString(36).substr(2, 9);
    const expiresAt = new Date(Date.now() + 3600000).toISOString(); // 1 hour
    const id = generateId();
    
    const stmt = this.db.prepare(`
      INSERT INTO password_reset_tokens (id, user_id, token, expires_at)
      VALUES (?, ?, ?, ?)
    `);
    stmt.run(id, userId, token, expiresAt);
    return token;
  }

  validateResetToken(token: string): string | null {
    const stmt = this.db.prepare(`
      SELECT user_id FROM password_reset_tokens 
      WHERE token = ? AND expires_at > datetime('now') AND used = FALSE
    `);
    const result = stmt.get(token) as { user_id: string } | null;
    return result?.user_id || null;
  }

  useResetToken(token: string): void {
    const stmt = this.db.prepare(`
      UPDATE password_reset_tokens SET used = TRUE WHERE token = ?
    `);
    stmt.run(token);
  }

  updateUserPassword(userId: string, passwordHash: string): void {
    const stmt = this.db.prepare(`
      UPDATE users SET password_hash = ? WHERE id = ?
    `);
    stmt.run(passwordHash, userId);
  }

  close() {
    this.db.close();
  }
}

export const db = new DatabaseManager();