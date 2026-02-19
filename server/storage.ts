import { type User, type InsertUser, type HighScore, type InsertHighScore, highScores } from "@shared/schema";
import { randomUUID } from "crypto";
import { db } from "./db";
import { desc, eq } from "drizzle-orm";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  getTopScores(mode: string, limit?: number): Promise<HighScore[]>;
  addScore(score: InsertHighScore): Promise<HighScore>;
  getLowestTopScore(mode: string, limit?: number): Promise<number>;
}

export class DatabaseStorage implements IStorage {
  private users: Map<string, User>;

  constructor() {
    this.users = new Map();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getTopScores(mode: string, limit: number = 10): Promise<HighScore[]> {
    return db
      .select()
      .from(highScores)
      .where(eq(highScores.mode, mode))
      .orderBy(desc(highScores.score))
      .limit(limit);
  }

  async addScore(score: InsertHighScore): Promise<HighScore> {
    const [result] = await db.insert(highScores).values(score).returning();
    return result;
  }

  async getLowestTopScore(mode: string, limit: number = 10): Promise<number> {
    const scores = await this.getTopScores(mode, limit);
    if (scores.length < limit) return -1;
    return scores[scores.length - 1].score;
  }
}

export const storage = new DatabaseStorage();
