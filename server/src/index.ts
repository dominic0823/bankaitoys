import express from "express";
import cors from "cors";
import toysRouter from "./routes/toys";
import ordersRouter from "./routes/orders";

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

app.use("/api/toys", toysRouter);
app.use("/api/orders", ordersRouter);

app.get("/", (_req, res) => {
  res.json({ message: "BankaiToys API running 🧸" });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
