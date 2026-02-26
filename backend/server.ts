// Shared imports
import express, {type Request, type Response} from "express";
import cors from "cors";
import dotenv from 'dotenv';
import mysql from "mysql2/promise";

// MongoDb imports
import { connectMdb } from "./users_db_modules/users_db";
import { disconnectMdb } from "./users_db_modules/users_db";
import { User } from "./users_db_modules/models/User";
import userRoutes from "./users_db_modules/routes/user";
import { Contact } from "./contact_db_modules/Contact";

dotenv.config();

// Creating app
const app = express();

// Using app
app.use(cors());
app.use(express.json());
app.use("/api/users", userRoutes);

// --------------------------------------------------------- //
// MONGODB USERS DATABASE
// --------------------------------------------------------- //

async function initUsersDb() {
    try {
        await connectMdb(process.env.MONGODB_URI);
        console.log("MongoDB: Ready.");
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
}

// GET USER
app.get("/api/login", async (req, res) => {
    const { email } = req.query;

    if (!email || typeof email !== "string") {
        res.status(400).json({ error: "Email is required" });
        return;
    }

    try {
        const user = await User.findOne({ email: email.trim() });

        if (!user) {
            res.status(404).json({ error: "User not found" });
            return;
        }

        res.json({
            userId: user.userId,
            username: user.username,
            email: user.email,
        });
    } catch (error) {
        console.error("Login error:", error);
        res.status(500).json({ error: "Failed to find user" });
    }
});

// POST CONTACT
app.post("/api/contact", async (req, res) => {
    const { firstName, lastName, email, phone, message } = req.body;

    if (!firstName || !email || !message) {
        res.status(400).json({ error: "First name, email, and message are required." });
        return;
    }

    try {
        const newContact = await Contact.create({ firstName, lastName, email, phone, message });
        res.status(201).json({ message: "Message sent!", contact: newContact });
    } catch (error) {
        console.error("Contact error:", error);
        res.status(500).json({ error: "Failed to save contact message" });
    }
});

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

// GET LEADERBOARD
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

// POST LEADERBOARD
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

// PUT LEADERBOARD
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

// DELETE LEADERBOARD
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