import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replitAuth";
import { generateQuizzesForDate } from "./quizGenerator";

export async function registerRoutes(app: Express): Promise<Server> {
  // Setup Replit Auth
  await setupAuth(app);

  // Auth routes
  app.get('/api/auth/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // User interests
  app.post('/api/user/interests', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { interests } = req.body;
      await storage.updateUserInterests(userId, interests);
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error updating interests:", error);
      res.status(500).json({ message: "Failed to update interests" });
    }
  });

  // Get daily quiz
  app.get('/api/quiz/daily', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      const today = new Date().toISOString().split('T')[0];
      
      // Get or generate today's quizzes
      let quizzes = await storage.getDailyQuizzes(today, 5);
      
      if (quizzes.length === 0) {
        // Generate new quizzes using user's interests or default categories
        const categories = user?.interests || ['Science', 'History', 'Geography', 'Sports', 'Technology'];
        const generatedQuizzes = await generateQuizzesForDate(today, categories);
        
        // Save generated quizzes with the correct date
        for (const quiz of generatedQuizzes) {
          await storage.createQuiz(quiz, today);
        }
        
        quizzes = await storage.getDailyQuizzes(today, 5);
      }

      // Check if user has completed ALL quizzes for today
      const userAnswers = await storage.getUserAnswersForDate(userId, today);
      const hasCompletedAll = userAnswers.length >= quizzes.length;

      if (hasCompletedAll) {
        return res.json({ completed: true, answers: userAnswers });
      }

      res.json({ completed: false, quizzes });
    } catch (error) {
      console.error("Error fetching daily quiz:", error);
      res.status(500).json({ message: "Failed to fetch daily quiz" });
    }
  });

  // Submit quiz answer
  app.post('/api/quiz/submit', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { quizId, selectedOption } = req.body;

      // Get quiz
      const quiz = await storage.getQuizById(quizId);
      if (!quiz) {
        return res.status(404).json({ message: "Quiz not found" });
      }

      // Check if already answered (check before saving to prevent duplicates)
      const existing = await storage.getUserAnswerForQuiz(userId, quizId);
      if (existing) {
        return res.status(400).json({ message: "Quiz already answered" });
      }

      // Calculate score
      const isCorrect = selectedOption === quiz.correctAnswer;
      const pointsEarned = isCorrect ? 10 : 0;

      // Save answer
      await storage.createAnswer({
        userId,
        quizId,
        selectedOption,
        isCorrect,
        pointsEarned,
      });

      // Update user points only if answer is correct
      const user = await storage.getUser(userId);
      if (isCorrect) {
        const newTotalPoints = (user?.totalPoints || 0) + pointsEarned;
        await storage.updateUserPoints(userId, newTotalPoints);
      }

      // Update streak only after checking all daily quizzes completion with all correct answers
      const today = new Date().toISOString().split('T')[0];
      const userAnswersToday = await storage.getUserAnswersForDate(userId, today);
      const dailyQuizzes = await storage.getDailyQuizzes(today, 5);
      
      // Only update streak if user has completed all daily quizzes AND all are correct
      const hasCompletedAll = userAnswersToday.length >= dailyQuizzes.length;
      const allCorrect = userAnswersToday.every(ans => ans.isCorrect);
      
      if (hasCompletedAll && allCorrect) {
        const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
        const lastQuizDate = user?.lastQuizDate;

        let newStreak = 1;
        if (lastQuizDate === yesterday) {
          newStreak = (user?.streak || 0) + 1;
        } else if (lastQuizDate === today) {
          newStreak = user?.streak || 1;
        }

        await storage.updateUserStreak(userId, newStreak, today);
      }

      // Update leaderboard with total daily score
      const dailyScore = userAnswersToday.reduce((sum, ans) => sum + ans.pointsEarned, 0);
      await storage.updateLeaderboard(userId, today, dailyScore);

      const updatedUser = await storage.getUser(userId);

      res.json({
        isCorrect,
        correctAnswer: quiz.options[quiz.correctAnswer],
        pointsEarned,
        streak: updatedUser?.streak || user?.streak || 1,
        totalPoints: updatedUser?.totalPoints || user?.totalPoints || 0,
      });
    } catch (error) {
      console.error("Error submitting quiz:", error);
      res.status(500).json({ message: "Failed to submit quiz" });
    }
  });

  // Get leaderboard
  app.get('/api/leaderboard', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const today = new Date().toISOString().split('T')[0];
      
      const leaderboard = await storage.getLeaderboardForDate(today);
      
      const formattedLeaderboard = leaderboard.map((entry) => ({
        id: entry.user.id,
        name: entry.user.firstName || entry.user.email || 'Anonymous',
        score: entry.score,
        rank: entry.rank,
        isCurrentUser: entry.user.id === userId,
      }));

      res.json(formattedLeaderboard);
    } catch (error) {
      console.error("Error fetching leaderboard:", error);
      res.status(500).json({ message: "Failed to fetch leaderboard" });
    }
  });

  // Get user profile with badges
  app.get('/api/profile', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

      // Calculate total quizzes completed
      const today = new Date().toISOString().split('T')[0];
      const allAnswers = await storage.getUserAnswersForDate(userId, today);
      
      // Simplified badge logic
      const badges = [
        {
          id: 'streak-5',
          name: '5 Day Streak',
          description: '5 days in a row',
          earned: (user.streak || 0) >= 5,
          icon: 'flame'
        },
        {
          id: 'streak-30',
          name: '30 Day Streak',
          description: '30 days in a row',
          earned: (user.streak || 0) >= 30,
          icon: 'fire'
        },
        {
          id: 'quiz-10',
          name: '10 Quizzes',
          description: 'Complete 10 quizzes',
          earned: allAnswers.length >= 10,
          icon: 'target'
        },
        {
          id: 'perfect',
          name: 'Perfect Score',
          description: 'Get 100% on a quiz',
          earned: allAnswers.every(a => a.isCorrect) && allAnswers.length > 0,
          icon: 'star'
        },
      ];

      res.json({
        user: {
          id: user.id,
          name: user.firstName || user.email || 'Anonymous',
          email: user.email,
          profileImageUrl: user.profileImageUrl,
        },
        totalPoints: user.totalPoints || 0,
        currentStreak: user.streak || 0,
        quizzesCompleted: allAnswers.length,
        badges,
      });
    } catch (error) {
      console.error("Error fetching profile:", error);
      res.status(500).json({ message: "Failed to fetch profile" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
