import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertHighScoreSchema } from "@shared/schema";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.get("/api/high-scores/:mode", async (req, res) => {
    const { mode } = req.params;
    if (mode !== "regular" && mode !== "starwars") {
      return res.status(400).json({ error: "Invalid mode" });
    }
    const scores = await storage.getTopScores(mode, 10);
    res.json(scores);
  });

  app.get("/api/high-scores/:mode/lowest", async (req, res) => {
    const { mode } = req.params;
    if (mode !== "regular" && mode !== "starwars") {
      return res.status(400).json({ error: "Invalid mode" });
    }
    const lowest = await storage.getLowestTopScore(mode, 10);
    res.json({ lowestScore: lowest });
  });

  app.post("/api/high-scores", async (req, res) => {
    const parsed = insertHighScoreSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ error: parsed.error.errors });
    }
    const { initials, score, mode } = parsed.data;
    if (mode !== "regular" && mode !== "starwars") {
      return res.status(400).json({ error: "Invalid mode" });
    }
    if (initials.length < 1 || initials.length > 3) {
      return res.status(400).json({ error: "Initials must be 1-3 characters" });
    }
    const result = await storage.addScore(parsed.data);
    res.json(result);
  });

  return httpServer;
}
