// routes/statsRoutes.js

const express = require("express");
const router = express.Router();

const { getStats } = require("../controllers/statsController");

// GET: /api/admin/stats
router.get("/stats", getStats);

module.exports = router;