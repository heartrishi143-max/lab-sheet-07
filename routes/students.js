
import { Router } from "express";
import { pool } from "../db.js";
import { getGrade } from "../utils/grade.js";

const router = Router();

const withGrade = (student) => ({
  ...student,
  grade: getGrade(student.marks),
});

// Allowed sorting columns
const sortColumns = new Map([
  ["id", "id"],
  ["marks", "marks"],
  ["name", "name"],
]);

// Validate student details
function validateStudent(body) {
  const errors = [];

  const name =
    typeof body.name === "string" ? body.name.trim() : "";

  const marks = Number(body.marks);

  if (name === "") {
    errors.push("Name is required.");
  } else if (name.length > 50) {
    errors.push("Name must be 50 characters or fewer.");
  }

  if (
    body.marks === undefined ||
    body.marks === "" ||
    typeof body.marks === "boolean" ||
    body.marks === null ||
    !Number.isFinite(marks)
  ) {
    errors.push("Marks must be a number.");
  } else if (marks < 0 || marks > 100) {
    errors.push("Marks must be between 0 and 100.");
  } else if (!Number.isInteger(marks)) {
    errors.push("Marks must be a whole number.");
  }

  return { errors, name, marks };
}

// GET all students with filtering and sorting
router.get("/", async (req, res) => {
  const min = Number(req.query.minMarks ?? 0);

  // Validate minimum marks
  if (!Number.isFinite(min) || min < 0 || min > 100) {
    return res.status(400).json({
      error: "minMarks must be between 0 and 100",
    });
  }

  // Validate sorting column
  const sortColumn =
    req.query.sort === undefined
      ? "id"
      : typeof req.query.sort === "string"
        ? sortColumns.get(req.query.sort)
        : undefined;

  if (!sortColumn) {
    return res.status(400).json({
      error: "sort must be one of: id, marks, name",
    });
  }

  const [rows] = await pool.execute(
    `SELECT s.id, s.name, s.marks, s.module_code, m.title AS module_title
     FROM students AS s
     LEFT JOIN modules AS m ON m.code = s.module_code
     WHERE s.marks >= ?
     ORDER BY s.${sortColumn}`,
    [min]
  );

  res.json(rows.map(withGrade));
});

// GET student summary
router.get("/summary", async (req, res) => {
  const [rows] = await pool.query(`
    SELECT
      COUNT(*) AS count,
      ROUND(AVG(marks), 1) AS average,
      MAX(marks) AS highest,
      SUM(marks >= 40) AS passed
    FROM students
  `);

  const summary = rows[0];

  res.json({
    count: Number(summary.count),
    average: Number(summary.average),
    highest: Number(summary.highest),
    passed: Number(summary.passed),
  });
});

// GET student by name (SQL Injection prevention)
router.get("/search", async (req, res) => {
  const name =
    typeof req.query.name === "string"
      ? req.query.name.trim()
      : "";

  const [rows] = await pool.execute(
    "SELECT id, name, marks FROM students WHERE name = ?",
    [name]
  );

  res.json(rows.map(withGrade));
});

// GET student by ID
router.get("/:id", async (req, res) => {
  const [rows] = await pool.execute(
    "SELECT id, name, marks FROM students WHERE id = ?",
    [req.params.id]
  );

  if (rows.length === 0) {
    return res.status(404).json({
      error: "Student not found",
    });
  }

  res.json(withGrade(rows[0]));
});

// ADD new student
router.post("/", async (req, res) => {
  const { errors, name, marks } = validateStudent(
    req.body ?? {}
  );

  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }

  const [result] = await pool.execute(
    "INSERT INTO students (name, marks) VALUES (?, ?)",
    [name, marks]
  );

  res.status(201).json(
    withGrade({
      id: result.insertId,
      name,
      marks,
    })
  );
});

// DELETE student
router.delete("/:id", async (req, res) => {
  const [result] = await pool.execute(
    "DELETE FROM students WHERE id = ?",
    [req.params.id]
  );

  if (result.affectedRows === 0) {
    return res.status(404).json({
      error: "Student not found",
    });
  }

  res.status(204).end();
});

export default router;
