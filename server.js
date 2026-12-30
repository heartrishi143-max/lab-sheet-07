import express from "express";
import studentRoutes from "./routes/students.js";
import moduleRoutes from "./routes/modules.js";
import { checkConnection } from "./db.js";

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static("public"));
app.use("/api/students", studentRoutes);
app.use("/api/modules", moduleRoutes);

app.use((req, res) => {
  res.status(404).json({ error: `Cannot ${req.method} ${req.url}` });
});

app.use((err, req, res, next) => {
  console.error(err.message);
  const status = err.status ?? 500;
  res.status(status).json({
    error: status === 500 ? "Something went wrong on the server" : err.message,
  });
});

try {
  await checkConnection();
} catch (err) {
  console.error("Could not connect to MySQL:", err.message);
  process.exit(1);
}

app.listen(PORT, "127.0.0.1", () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
