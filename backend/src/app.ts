import express from "express";
import cors from "cors";
import "express-async-errors";
import { routes } from "./routes/index.js";
import { errorHandling } from "./middlewares/error-handling.js";

const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);
app.use(express.json());
app.use(routes);

app.use(errorHandling);

export { app };
