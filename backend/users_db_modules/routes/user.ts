import { Router } from "express";
import { User } from "../models/User";

const router = Router();

// POST
router.post("/", async (req, res) => {
    try {
        const created = await User.create(req.body);
        res.status(201).send(created);
    } catch (error) {
        res.status(400).json(error);
    }
});

// GET
router.get("/", async (req, res) => {
    try {
        const users = await User.find({});
        if (!users) return res.status(404).send("Users not found");
        res.status(201).json(users);
    } catch (error) {
        res.status(400).json(error);
    }
});

router.get("/:id", async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if (!user) return res.status(404).json({ error: "User not found" });
        res.status(201).json(user);
    } catch (error) {
        res.status(400).json(error);
    }
});

// PUT
router.put("/:id", async (req, res) => {
    try {
        const updated = await User.findByIdAndUpdate(req.params.id, req.body, { runValidators: true });
        if (!updated) return res.status(404).json({ error: "User not found or updated" });
        res.json(updated);
    } catch (err) {
        res.status(400).json(err);
    }
});

// DELETE
router.delete("/:id", async (req, res) => {
    try {
        const deleted = await User.findByIdAndDelete(req.params.id, req.body);
        if (!deleted) return res.status(404).json({ error: "User not found or deleted" });
        res.json(deleted);
    } catch (err) {
        res.status(400).json(err);
    }
});

export default router;