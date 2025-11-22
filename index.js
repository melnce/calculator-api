import express from "express";
import routes from "./routes.js";

const app = express();

app.use(express.json());
app.use("/", routes);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Calculator API running on http://localhost:${PORT}`);
});
