const express = require("express");
const router = express.Router();
const { getUsers, createUser } = require("../controllers/UserController");

// GET /api/users - get all users
router.get("/", getUsers);

// POST /api/users - create a new user
router.post("/", createUser);

module.exports = router;
