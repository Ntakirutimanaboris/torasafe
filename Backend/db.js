// db.js
// This file handles MySQL connection

const mysql = require("mysql2");

// Create connection to database
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",   // change if you have password
    database: "tora_safe"
});

// Connect to DB
db.connect((err) => {
    if (err) {
        console.log("❌ Database connection failed");
        console.log(err);
    } else {
        console.log("✅ Connected to MySQL Database");
    }
});

module.exports = db;