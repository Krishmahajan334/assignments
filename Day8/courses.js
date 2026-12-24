const db = require("./db");

async function getAllCourses() {
  const [rows] = await db.execute("SELECT * FROM courses");
  return rows;
}

async function getCourseById(courseId) {
  const [rows] = await db.execute("SELECT * FROM courses WHERE course_id = ?", [courseId]);
  return rows[0] || null;
}

async function createCourse(courseName, description, startDate, endDate, totalPlannedHours = 0) {
  const sql =
    "INSERT INTO courses (course_name, description, start_date, end_date, total_planned_hours) VALUES (?, ?, ?, ?, ?)";
  const [result] = await db.execute(sql, [
    courseName,
    description,
    startDate,
    endDate,
    totalPlannedHours,
  ]);
  return result.insertId;
}

async function updateCourse(
  courseId,
  courseName,
  description,
  startDate,
  endDate,
  totalPlannedHours
) {
  const sql =
    "UPDATE courses SET course_name = ?, description = ?, start_date = ?, end_date = ?, total_planned_hours = ? WHERE course_id = ?";
  const [result] = await db.execute(sql, [
    courseName,
    description,
    startDate,
    endDate,
    totalPlannedHours,
    courseId,
  ]);
  return result.affectedRows;
}

async function updateCourseStatus(courseId, status) {
  const sql = "UPDATE courses SET status = ? WHERE course_id = ?";
  const [result] = await db.execute(sql, [status, courseId]);
  return result.affectedRows;
}

async function deleteCourse(courseId) {
  const sql = "DELETE FROM courses WHERE course_id = ?";
  const [result] = await db.execute(sql, [courseId]);
  return result.affectedRows;
}

async function getCoursesByStatus(status) {
  const sql = "SELECT * FROM courses WHERE status = ?";
  const [rows] = await db.execute(sql, [status]);
  return rows;
}

module.exports = {
  getAllCourses,
  getCourseById,
  createCourse,
  updateCourse,
  updateCourseStatus,
  deleteCourse,
  getCoursesByStatus,
};

