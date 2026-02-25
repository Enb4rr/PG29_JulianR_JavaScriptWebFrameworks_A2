// Shared imports
import express, {type Request, type Response} from "express";
import cors from "cors";
import dotenv from 'dotenv';
import mysql from "mysql2/promise";

// MongoDb imports
import { connectMdb } from "./users_db_modules/users_db";
import { disconnectMdb } from "./users_db_modules/users_db";
import userRoutes from "./users_db_modules/routes/user";

dotenv.config();

// Creating app
const app = express();

// Using app
app.use(cors());
app.use(express.json());

// --------------------------------------------------------- //
// MONGODB USERS DATABASE
// --------------------------------------------------------- //

async function initUsersDb() {
    try {
        await connectMdb(process.env.MONGODB_URI);
        const port = Number(process.env.MONGODB_URI);
        app.listen(port, () => console.log(`Server started on port ${port}`));
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
}

// --------------------------------------------------------- //
// MYSQL LEADERBOARD DATABASE
// --------------------------------------------------------- //

// MySQL Setup
let mysqlPool: mysql.Pool;

async function initLeaderboardsDb() {
    mysqlPool = mysql.createPool({
        host: process.env.MYSQL_HOST || "localhost",
        user: process.env.MYSQL_USER,
        password: process.env.MYSQL_PASSWORD,
        database: process.env.MYSQL_DB,
        waitForConnections: true,
        connectionLimit: 10,
    });

    // Test the connection
    await mysqlPool.execute("SELECT 1");
    console.log("MySQL: Ready.");
}

// CHECK PING
app.get("/api/ping", (req: Request, res: Response) => {
    res.json({ message: "OK" });
});

// GET
app.get("/api/leaderboard", async (req: Request, res: Response) => {
   try {
       const [rows] = await mysqlPool.execute(
           "SELECT id, player, score FROM leaderboard ORDER BY score DESC"
       );
       res.json(rows);
   } catch (error) {
       console.error("Leaderboards DB error:", error);
       res.status(500).json("Failed to load leaderboards");
   }
});

// POST
app.post("/api/leaderboard", async (req: Request, res: Response) => {
    
    // Checking post values
   const { player, score } = req.body;
    if (!player || typeof score !== "number") {
        res.status(400).json({ error: "player and numeric score are required." });
        return;
    }
   
   // Try update
    try {
       // Check if player already exists
        const [result] = await mysqlPool.execute(
            "SELECT id, score FROM leaderboard WHERE player = ?",
            [player]
        );
        const rows = result as any[];
        
        // If player exists
        if (rows.length > 0) {
            const existingPlayer = rows[0];
            
            if (score > existingPlayer.score) {
                await mysqlPool.execute(
                  "UPDATE leaderboard SET score = ? WHERE id = ?",
                  [score, existingPlayer.id]  
                );
                
                res.json({ message: "Score updated!", player, score })
            } else {
                res.json({
                   message: "Existing score is higher than new score",
                    player,
                    score: existingPlayer.score
                });
            }
        } else {
            // Insert new score into leaderboard
            await mysqlPool.execute(
              "INSERT INTO leaderboard (player, score) VALUES (?, ?)",
              [player, score]  
            );
            
            res.status(201).json({ message: "Player added!", player, score });
        }
        
        
    } catch (error) {
        console.error("Leaderboards DB error:", error);
        res.status(500).json("Failed to update leaderboards");
    }
});

// PUT
app.put("/api/leaderboard", async (req: Request, res: Response) => {
    const { player } = req.params;
    const { score } = req.body;
    
    if (!player || typeof score !== "number") {
        res.status(400).json({ error: "player and numeric score are required." });
        return;
    }
    
    try {
        const [result] = await mysqlPool.execute(
          "SELECT id FROM leaderboard WHERE player = ?",
          [player]  
        );
        
        const rows = result as any[];
        
        if (rows.length === 0) {
            res.status(404).json({ error: "Player not found" });
            return;
        }
        
        await mysqlPool.execute(
            "UPDATE leaderboard SET score = ? WHERE id = ?",
            [score, player]
        );
        
        res.json({ message: "Score updated", player, score });
        
    } catch (error) {
        console.error("Leaderboards DB error:", error);
        res.status(500).json("Failed to update leaderboards");
    }
});

// DELETE
app.delete("/api/leaderboard", async (req: Request, res: Response) => {
    const { player } = req.params;

    if (!player) {
        res.status(400).json({ error: "Player not found" });
        return;
    }

    try {
        const [result] = await mysqlPool.execute(
            "DELETE FROM leaderboard WHERE player = ?",
            [player]
        );

        const deleteResult = result as any;

        if (deleteResult.affectedRows === 0) {
            res.status(404).json({ error: "Player not found" });
            return;
        }

        res.json({ message: "Player deleted successfully", player });

    } catch (error) {
        console.error("MySQL error:", error);
        res.status(500).json({ error: "Failed to delete player." });
    }
});

// --------------------------------------------------------- //
// SET UP
// --------------------------------------------------------- //

async function start() {
    try {
        await initLeaderboardsDb();
        await initUsersDb();
        
        app.listen(process.env.PORT, () => {
            console.log(`Server started on port ${process.env.PORT}`);
        });
    } catch (error) {
        console.error("Failed to start server:", error);
        process.exit(1);
    }
}

start();