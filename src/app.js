import express from "express";
import cors from "cors";
import morgan from "morgan";
import authRoutes from "./routes/authRoutes.js";
import ngoRoutes from "./routes/ngoRoutes.js";
import donationRoutes from "./routes/donationroutes.js";


const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/ngos", ngoRoutes);
app.use("/api/donations", donationRoutes);

app.get("/", (req, res) => {
  res.send("DilSeDonate backend is running");
});

export default app;
