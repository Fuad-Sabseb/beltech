import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import helmet from "helmet";
import { healthRouter } from "./routes/health.js";

dotenv.config();

const app = express();
const port = Number(process.env.PORT) || 4000;
const clientOrigin = process.env.CLIENT_ORIGIN || "http://localhost:3000";

app.use(helmet());
app.use(
  cors({
    origin: clientOrigin,
  })
);
app.use(express.json());

app.use("/api/health", healthRouter);

app.listen(port, () => {
  console.log(`Server listening on http://localhost:${port}`);
});
