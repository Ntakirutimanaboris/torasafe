// config/db.js
// This file handles MySQL database connection for Tora Safe system

const mysql = require("mysql2");

// Create database connection
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",        // put your MySQL password if you have one
    database: "tora_safe"
});

// Connect to database
db.connect((err) => {
    if (err) {
        console.log("❌ Database connection failed");
        console.log(err);
    } else {
        console.log("✅ Connected to MySQL database (tora_safe)");
    }
});

// Export connection so other files can use it
module.exports = db;