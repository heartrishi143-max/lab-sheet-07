import { Router } from "express";
import { pool } from "../db.js";

const router = Router();

router.get("/", async (req, res) => {
  const [rows] = await pool.query(
    `SELECT m.code, m.title, m.credits, COUNT(s.id) AS student_count
     FROM modules AS m
     LEFT JOIN students AS s ON s.module_code = m.code
     GROUP BY m.code, m.title, m.credits
     ORDER BY m.code`
  );

  res.json(
    rows.map((module) => ({
      ...module,
      credits: Number(module.credits),
      student_count: Number(module.student_count),
    }))
  );
});

export default router;
