import "dotenv/config";
import cors from "cors";
import { app } from "./app.js";

const PORT = process.env.PORT || 3333;

app.use(cors());

app.listen(PORT, () => {
  console.log(`Listening on port ${PORT}`);
});
