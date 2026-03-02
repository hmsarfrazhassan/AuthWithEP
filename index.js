import express from "express";
import dotenv from "dotenv";
import authRouter from "./routes/authRoutes.js";
import { connectionDB } from "./config/db.js";

dotenv.config({ path: ["./config/config.env"] });
// database connection
connectionDB();

//app instance
const app = express();

// json body parser
app.use(express.json());

// api routes
app.use("/api/v1", authRouter);

const PORT = process.env.PORT;

const server = app.listen(PORT, () => {
  console.log(`App is running on PORT ${PORT}`);
});
