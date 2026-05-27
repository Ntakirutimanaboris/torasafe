// routes/candidateRoutes.js

const express = require("express");
const router = express.Router();

const { addCandidate } = require("../controllers/candidateController");

// POST: /api/admin/candidate
router.post("/candidate", addCandidate);

module.exports = router;