const db = require("../config/db");

exports.addCandidate = (req, res) => {

    const { name, party, position } = req.body;

    // Validation
    if (!name || !party || !position) {
        return res.status(400).json({
            message: "❌ All fields are required"
        });
    }

    const sql = "INSERT INTO candidates (name, party, position) VALUES (?, ?, ?)";

    db.query(sql, [name, party, position], (err, result) => {

        if (err) {
            return res.status(500).json({
                message: "❌ Database error",
                error: err
            });
        }

        // Activity log
        db.query(
            "INSERT INTO activity_logs (message) VALUES (?)",
            [`Candidate ${name} added`]
        );

        return res.status(201).json({
            message: "✅ Candidate added successfully",
            id: result.insertId
        });
    });
};