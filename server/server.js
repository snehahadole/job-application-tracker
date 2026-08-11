require("dotenv").config();
const express = require("express");
const cors = require("cors");
const pool = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const applicationRoutes = require("./routes/applicationRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
res.send("Welcome to Job Application Tracker Backend");
});

app.use("/api/auth", authRoutes);
app.use("/api/user", userRoutes);
app.use("/api/applications", applicationRoutes);
app.use("/api/dashboard", dashboardRoutes);

pool.query("SELECT NOW()", (err, result) => {
if (err) {
console.error("Database connection failed:", err.message);
} else {
console.log("PostgreSQL connected successfully!");
}
});

app.listen(PORT, () => {
console.log(`Server is running on port ${PORT}`);
});
