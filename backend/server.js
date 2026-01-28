const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const payrollProfileRoutes = require("./routes/payrollProfileRoutes");
const salaryStructureRoutes = require("./routes/salaryStructureRoutes");

require("dotenv").config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/invite", require("./routes/inviteRoutes"));
app.use("/api/statutory", require("./routes/statutoryRoutes"));
app.use("/api/payroll-profile", payrollProfileRoutes);
app.use("/api/salary-structure", salaryStructureRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
