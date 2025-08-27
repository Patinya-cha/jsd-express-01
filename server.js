import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import apiRoutes from "./api/v1/notes.js";
import { connectMongo } from "./config/mongo.js";

dotenv.config();

const app = express();

const corsOptions = {
  orign: [
    "http://localhost:5173",
    "http://localhost:5174",
    "http://localhost:5175",
  ],
};

app.use(cors(corsOptions));
//install middleware.json
app.use(express.json());

app.use("/", apiRoutes);

app.use((req, res, next) => {
  const error = new Error("Not Found...");
  error.status = 404;
  next(error);
});

//centralized error handleling middleware
app.use((err, req, res, next) => {
  console.error(err.stack); //stack is operation err
  res.status(err.status || 500).json({
    //Shipped in json format
    succes: false,
    message: err.message || "Internal Server Error",
  });
});

const PORT = 3000;

(async () => {
  try {
    await connectMongo();
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT} ✅ 🙌`);
    });
  } catch (err) {
    console.error("Startup error!", err);
    process.exit(1);
  }
})();
