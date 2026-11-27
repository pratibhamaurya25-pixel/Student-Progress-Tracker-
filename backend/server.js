import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";

import progressRoutes from "./routes/progressRoutes.js";

dotenv.config();

const app = express();

app.use(cors({
    origin: process.env.CLIENT_URL,
    credentials: true
}));

app.use(express.json());

app.use(express.static("../frontend"));

mongoose.connect(process.env.MONGODB_URI)
.then(() => {
    console.log("MongoDB connected");
})
.catch((error) => {
    console.log("MongoDB connection error:", error);
});

app.use("/progress", progressRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});


