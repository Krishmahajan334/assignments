const mysql = require('mysql2/promise')
const dotenv = require('dotenv')
dotenv.config()

// create mysql connection pool
const db = mysql.createPool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_APPDB,
    connectionLimit: 10,
    waitForConnections: true
})

// 1. Get all courses
async function getAllCourses() {
    try {
        const [rows] = await db.execute("SELECT * FROM courses")
        return rows
    } catch (error) {
        console.log("ERROR:", error.message)
    }
}

// 2. Get course by course_id
async function getCourseById(courseId) {
    try {
        const sql = "SELECT * FROM courses WHERE course_id = ?"
        const [rows] = await db.execute(sql, [courseId])
        return rows[0] || null
    } catch (error) {
        console.log("ERROR:", error.message)
    }
}

// 3. Create new course
async function createCourse(courseName, description, startDate, endDate, totalPlannedHours) {
    try {
        const sql = "INSERT INTO courses (course_name, description, start_date, end_date, total_planned_hours) VALUES (?, ?, ?, ?, ?)"
        const [result] = await db.execute(sql, [courseName, description, startDate, endDate, totalPlannedHours])
        return result.insertId
    } catch (error) {
        console.log("ERROR:", error.message)
    }
}

// 4. Update course details
async function updateCourse(courseId, courseName, description, startDate, endDate, totalPlannedHours) {
    try {
        const sql = "UPDATE courses SET course_name = ?, description = ?, start_date = ?, end_date = ?, total_planned_hours = ? WHERE course_id = ?"
        const [result] = await db.execute(sql, [courseName, description, startDate, endDate, totalPlannedHours, courseId])
        return result.affectedRows
    } catch (error) {
        console.log("ERROR:", error.message)
    }
}

// 5. Update course status
async function updateCourseStatus(courseId, status) {
    try {
        const sql = "UPDATE courses SET status = ? WHERE course_id = ?"
        const [result] = await db.execute(sql, [status, courseId])
        return result.affectedRows
    } catch (error) {
        console.log("ERROR:", error.message)
    }
}

// 6. Delete course
async function deleteCourse(courseId) {
    try {
        const sql = "DELETE FROM courses WHERE course_id = ?"
        const [result] = await db.execute(sql, [courseId])
        return result.affectedRows
    } catch (error) {
        console.log("ERROR:", error.message)
    }
}

// 7. Get courses by status
async function getCoursesByStatus(status) {
    try {
        const sql = "SELECT * FROM courses WHERE status = ?"
        const [rows] = await db.execute(sql, [status])
        return rows
    } catch (error) {
        console.log("ERROR:", error.message)
    }
}

async function main() {
    try {
        console.log("--- All Courses ---")
        const courses = await getAllCourses()
        console.log(courses)

        console.log("\n--- Course By ID (1) ---")
        const courseById = await getCourseById(1)
        console.log(courseById)

        console.log("\n--- Active Courses ---")
        const activeCourses = await getCoursesByStatus("active")
        console.log(activeCourses)

        const newId = await createCourse("Test Course", "Demo description", "2027-02-01", "2027-04-30", 100.00)
        console.log("Inserted Course ID:", newId)

        const updatedRows = await updateCourse(newId, "Test Course Updated", "Updated description", "2027-02-01", "2027-05-15", 120.00)
        console.log("Updated Rows:", updatedRows)

        const statusRows = await updateCourseStatus(newId, "active")
        console.log("Status Updated Rows:", statusRows)

        const deletedRows = await deleteCourse(newId)
        console.log("Deleted Rows:", deletedRows)
    } catch (error) {
        console.log("ERROR:", error.message)
    } finally {
        await db.end()
    }
}

main()

