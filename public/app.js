const form = document.getElementById("add-form");
const nameInput = document.getElementById("name");
const marksInput = document.getElementById("marks");
const message = document.getElementById("message");
const rows = document.getElementById("rows");
const moduleRows = document.getElementById("modules-rows");
const summary = document.getElementById("summary");

function showMessage(text, isError = false) {
  message.textContent = text;
  message.className = isError ? "error" : "ok";
}

async function readResponse(response) {
  const data = response.status === 204 ? null : await response.json();
  if (!response.ok) {
    const detail = data?.errors?.join(" ") || data?.error;
    throw new Error(detail || `Request failed (${response.status}).`);
  }
  return data;
}

function showStudents(students) {
  rows.textContent = "";
  for (const student of students) {
    const row = document.createElement("tr");
    if (student.marks < 40) row.className = "fail";

    for (const value of [
      student.name,
      student.module_title || student.module_code || "—",
      student.marks,
      student.grade,
    ]) {
      const cell = document.createElement("td");
      cell.textContent = value;
      row.append(cell);
    }

    const actions = document.createElement("td");
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = "Remove";
    button.className = "remove";
    button.addEventListener("click", () => removeStudent(student.id, button));
    actions.append(button);
    row.append(actions);
    rows.append(row);
  }
}

function showModules(modules) {
  moduleRows.textContent = "";
  for (const module of modules) {
    const row = document.createElement("tr");
    for (const value of [
      module.code,
      module.title,
      module.credits,
      module.student_count,
    ]) {
      const cell = document.createElement("td");
      cell.textContent = value;
      row.append(cell);
    }
    moduleRows.append(row);
  }
}

async function loadAll() {
  try {
    const [listResponse, summaryResponse, modulesResponse] = await Promise.all([
      fetch("/api/students"),
      fetch("/api/students/summary"),
      fetch("/api/modules"),
    ]);
    const students = await readResponse(listResponse);
    const result = await readResponse(summaryResponse);
    const modules = await readResponse(modulesResponse);
    showStudents(students);
    showModules(modules);
    summary.textContent =
      `Students: ${result.count} | Average: ${result.average} | ` +
      `Highest: ${result.highest} | Passed: ${result.passed}`;
  } catch (error) {
    showMessage(`Could not load students: ${error.message}`, true);
  }
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const body = {
    name: nameInput.value,
    marks: marksInput.value === "" ? undefined : Number(marksInput.value),
  };

  try {
    const response = await fetch("/api/students", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const student = await readResponse(response);
    form.reset();
    showMessage(`${student.name} added.`);
    await loadAll();
  } catch (error) {
    showMessage(`Could not add student: ${error.message}`, true);
  }
});

async function removeStudent(id, button) {
  if (!window.confirm("Remove this student?")) return;
  button.disabled = true;
  try {
    const response = await fetch(`/api/students/${id}`, { method: "DELETE" });
    await readResponse(response);
    showMessage("Student removed.");
    await loadAll();
  } catch (error) {
    showMessage(`Could not remove student: ${error.message}`, true);
    button.disabled = false;
  }
}

loadAll();
