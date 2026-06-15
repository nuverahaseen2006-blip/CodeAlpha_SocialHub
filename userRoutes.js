const express = require("express");
const router = express.Router();

const User = require("../models/User");

// Register User
router.post("/register", async (req, res) => {
    try {
        const newUser = new User(req.body);
        await newUser.save();

        res.status(201).json({
            message: "User Registered Successfully!"
        });

    } catch (err) {
        res.status(500).json(err);
    }
});

module.exports = router;