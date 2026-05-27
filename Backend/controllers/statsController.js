// controllers/statsController.js

const db = require("../db");

// GET DASHBOARD STATS
exports.getStats = (req, res) => {

    // Count voters
    db.query("SELECT COUNT(*) AS totalVoters FROM voters", (err, votersResult) => {

        if (err) return res.status(500).json(err);

        // Count candidates
        db.query("SELECT COUNT(*) AS totalCandidates FROM candidates", (err, candidatesResult) => {

            if (err) return res.status(500).json(err);

            // Active elections
            db.query("SELECT COUNT(*) AS activeElection FROM elections WHERE active = 1", (err, electionResult) => {

                if (err) return res.status(500).json(err);

                res.json({
                    totalVoters: votersResult[0].totalVoters,
                    totalCandidates: candidatesResult[0].totalCandidates,
                    activeElection: electionResult[0].activeElection,
                    systemSecurity: "98%"
                });
            });
        });
    });
};