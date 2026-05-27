

const express = require("express");
const cors = require("cors");

const app = express();

// Middleware
app.use(cors());            // allow frontend requests
app.use(express.json());     // read JSON body

// Routes
const candidateRoutes = require("./routes/candidatesRoutes");
const statsRoutes = require("./routes/statsRoutes");

app.use("/api/admin", candidateRoutes);
app.use("/api/admin", statsRoutes);

// Start server
const PORT = 5000;

app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});