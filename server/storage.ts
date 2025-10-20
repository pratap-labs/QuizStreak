import { type User, type UpsertUser, type Quiz, type InsertQuiz, type Answer, type InsertAnswer, type Leaderboard } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  updateUserStreak(userId: string, streak: number, lastQuizDate: string): Promise<void>;
  updateUserPoints(userId: string, points: number): Promise<void>;
  updateUserInterests(userId: string, interests: string[]): Promise<void>;
  
  // Quizzes
  getQuizzesByDate(date: string): Promise<Quiz[]>;
  getQuizById(id: string): Promise<Quiz | undefined>;
  createQuiz(quiz: InsertQuiz, date?: string): Promise<Quiz>;
  getDailyQuizzes(date: string, limit: number): Promise<Quiz[]>;
  
  // Answers
  getUserAnswerForQuiz(userId: string, quizId: string): Promise<Answer | undefined>;
  createAnswer(answer: InsertAnswer): Promise<Answer>;
  getUserAnswersForDate(userId: string, date: string): Promise<Answer[]>;
  
  // Leaderboard
  getLeaderboardForDate(date: string): Promise<Array<Leaderboard & { user: User }>>;
  updateLeaderboard(userId: string, date: string, score: number): Promise<void>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private quizzes: Map<string, Quiz>;
  private answers: Map<string, Answer>;
  private leaderboard: Map<string, Leaderboard>;

  constructor() {
    this.users = new Map();
    this.quizzes = new Map();
    this.answers = new Map();
    this.leaderboard = new Map();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.email === email,
    );
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const existing = await this.getUser(userData.id);
    if (existing) {
      const updated: User = {
        ...existing,
        email: userData.email || existing.email,
        firstName: userData.firstName || existing.firstName,
        lastName: userData.lastName || existing.lastName,
        profileImageUrl: userData.profileImageUrl || existing.profileImageUrl,
        updatedAt: new Date(),
      };
      this.users.set(updated.id, updated);
      return updated;
    }
    
    const user: User = {
      id: userData.id,
      email: userData.email || null,
      firstName: userData.firstName || null,
      lastName: userData.lastName || null,
      profileImageUrl: userData.profileImageUrl || null,
      streak: 0,
      totalPoints: 0,
      lastQuizDate: null,
      interests: null,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.users.set(user.id, user);
    return user;
  }

  async updateUserInterests(userId: string, interests: string[]): Promise<void> {
    const user = this.users.get(userId);
    if (user) {
      user.interests = interests as any;
      user.updatedAt = new Date();
      this.users.set(userId, user);
    }
  }

  async updateUserStreak(userId: string, streak: number, lastQuizDate: string): Promise<void> {
    const user = this.users.get(userId);
    if (user) {
      user.streak = streak;
      user.lastQuizDate = lastQuizDate;
      this.users.set(userId, user);
    }
  }

  async updateUserPoints(userId: string, points: number): Promise<void> {
    const user = this.users.get(userId);
    if (user) {
      user.totalPoints = points;
      this.users.set(userId, user);
    }
  }

  async getQuizzesByDate(date: string): Promise<Quiz[]> {
    return Array.from(this.quizzes.values()).filter(q => q.date === date);
  }

  async getQuizById(id: string): Promise<Quiz | undefined> {
    return this.quizzes.get(id);
  }

  async createQuiz(insertQuiz: InsertQuiz, date?: string): Promise<Quiz> {
    const id = randomUUID();
    const quiz: Quiz = {
      ...insertQuiz,
      options: insertQuiz.options as string[],
      id,
      date: date || new Date().toISOString().split('T')[0],
      createdAt: new Date(),
    };
    this.quizzes.set(id, quiz);
    return quiz;
  }

  async getDailyQuizzes(date: string, limit: number): Promise<Quiz[]> {
    const quizzes = Array.from(this.quizzes.values()).filter(q => q.date === date);
    return quizzes.slice(0, limit);
  }

  async getUserAnswerForQuiz(userId: string, quizId: string): Promise<Answer | undefined> {
    return Array.from(this.answers.values()).find(
      a => a.userId === userId && a.quizId === quizId
    );
  }

  async createAnswer(insertAnswer: InsertAnswer): Promise<Answer> {
    const id = randomUUID();
    const answer: Answer = {
      ...insertAnswer,
      id,
      timestamp: new Date(),
    };
    this.answers.set(id, answer);
    return answer;
  }

  async getUserAnswersForDate(userId: string, date: string): Promise<Answer[]> {
    return Array.from(this.answers.values()).filter(a => {
      const answerDate = a.timestamp.toISOString().split('T')[0];
      return a.userId === userId && answerDate === date;
    });
  }

  async getLeaderboardForDate(date: string): Promise<Array<Leaderboard & { user: User }>> {
    const entries = Array.from(this.leaderboard.values())
      .filter(l => l.date === date)
      .map(l => {
        const user = this.users.get(l.userId);
        return user ? { ...l, user } : null;
      })
      .filter((entry): entry is Leaderboard & { user: User } => entry !== null)
      .sort((a, b) => b.score - a.score);
    
    // Assign ranks
    entries.forEach((entry, index) => {
      entry.rank = index + 1;
    });
    
    return entries;
  }

  async updateLeaderboard(userId: string, date: string, score: number): Promise<void> {
    const key = `${userId}-${date}`;
    const existing = Array.from(this.leaderboard.values()).find(
      l => l.userId === userId && l.date === date
    );
    
    if (existing) {
      existing.score = score;
      this.leaderboard.set(existing.id, existing);
    } else {
      const id = randomUUID();
      const entry: Leaderboard = {
        id,
        userId,
        date,
        score,
        rank: null,
      };
      this.leaderboard.set(id, entry);
    }
  }
}

export const storage = new MemStorage();
