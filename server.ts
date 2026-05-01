import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // AI Advice Endpoint (Simulated but structured for expansion)
  app.post("/api/ai-advice", (req, res) => {
    const { transactions, goals, personality } = req.body;
    
    // Logic to simulate AI insight generation
    // In a real app, this would call Gemini, but instructions say 
    // "Write a function generateAIAdvice... that simulates a backend AI call."
    
    const totalExpenses = transactions
      .filter((t: any) => t.type === 'expense')
      .reduce((acc: number, t: any) => acc + t.amount, 0);
    
    const goalProgress = goals.reduce((acc: number, g: any) => acc + (g.currentAmount / g.targetAmount), 0) / (goals.length || 1);
    
    let advice = "";
    if (personality === 'Strict Coach') {
      if (totalExpenses > 2000) {
        advice = "Your spending is out of control. Cut down on non-essentials immediately to hit your emergency fund goal.";
      } else {
        advice = "Holding steady, but you could tighten the belt further on Utilities.";
      }
    } else if (personality === 'Encouraging Mentor') {
      advice = `You're making great progress! You've saved up significantly. Keep that momentum going towards your ${goals[0]?.name || 'next goal'}.`;
    } else {
      advice = "Statistically, your savings rate is in the top 15% for your budget bracket. Consider diversifying into a higher-yield savings account.";
    }

    res.json({
      id: Math.random().toString(36).substr(2, 9),
      timestamp: new Date().toISOString(),
      advice,
      category: totalExpenses > 1500 ? 'spending' : 'savings'
    });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`WealthWizard Server running on http://localhost:${PORT}`);
  });
}

startServer();
