USE icst_results;

-- Read: students with at least 70 marks.
SELECT id, name, marks
FROM students
WHERE marks >= 70;

-- Read: the two highest marks.
SELECT id, name, marks
FROM students
ORDER BY marks DESC
LIMIT 2;

-- Read: count, average, highest marks and number passed.
SELECT
  COUNT(*) AS count,
  ROUND(AVG(marks), 1) AS average,
  MAX(marks) AS highest,
  SUM(marks >= 40) AS passed
FROM students;

-- Read: each student with their module title.
SELECT s.name, s.marks, m.title
FROM students AS s
JOIN modules AS m ON s.module_code = m.code;

-- Read: every module and its student count, including empty modules.
SELECT m.title, COUNT(s.id) AS students
FROM modules AS m
LEFT JOIN students AS s ON s.module_code = m.code
GROUP BY m.code, m.title;

-- Before an UPDATE or DELETE, run its WHERE clause as a SELECT and verify
-- the matching row. Uncomment and run mutation examples individually.
-- UPDATE students SET marks = 82 WHERE id = 2;
-- DELETE FROM students WHERE id = 2;
