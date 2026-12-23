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

// 1. Get all modules
async function getAllModules() {
    try {
        const [rows] = await db.execute("SELECT * FROM modules")
        return rows
    } catch (error) {
        console.log("ERROR:", error.message)
    }
}

// 2. Get module by module_id
async function getModuleById(moduleId) {
    try {
        const sql = "SELECT * FROM modules WHERE module_id = ?"
        const [rows] = await db.execute(sql, [moduleId])
        return rows[0] || null
    } catch (error) {
        console.log("ERROR:", error.message)
    }
}

// 3. Get modules by course_id
async function getModulesByCourse(courseId) {
    try {
        const sql = "SELECT * FROM modules WHERE course_id = ?"
        const [rows] = await db.execute(sql, [courseId])
        return rows
    } catch (error) {
        console.log("ERROR:", error.message)
    }
}

// 4. Create new module
async function createModule(courseId, moduleName, description, plannedHours) {
    try {
        const sql = "INSERT INTO modules (course_id, module_name, description, planned_hours) VALUES (?, ?, ?, ?)"
        const [result] = await db.execute(sql, [courseId, moduleName, description, plannedHours])
        return result.insertId
    } catch (error) {
        console.log("ERROR:", error.message)
    }
}

// 5. Update module details
async function updateModule(moduleId, moduleName, description, plannedHours) {
    try {
        const sql = "UPDATE modules SET module_name = ?, description = ?, planned_hours = ? WHERE module_id = ?"
        const [result] = await db.execute(sql, [moduleName, description, plannedHours, moduleId])
        return result.affectedRows
    } catch (error) {
        console.log("ERROR:", error.message)
    }
}

// 6. Update module status
async function updateModuleStatus(moduleId, status) {
    try {
        const sql = "UPDATE modules SET status = ? WHERE module_id = ?"
        const [result] = await db.execute(sql, [status, moduleId])
        return result.affectedRows
    } catch (error) {
        console.log("ERROR:", error.message)
    }
}

// 7. Delete module
async function deleteModule(moduleId) {
    try {
        const sql = "DELETE FROM modules WHERE module_id = ?"
        const [result] = await db.execute(sql, [moduleId])
        return result.affectedRows
    } catch (error) {
        console.log("ERROR:", error.message)
    }
}

async function main() {
    try {
        console.log("--- All Modules ---")
        const modules = await getAllModules()
        console.log(modules)

        console.log("\n--- Module By ID (1) ---")
        const moduleById = await getModuleById(1)
        console.log(moduleById)

        console.log("\n--- Modules By Course (1) ---")
        const courseModules = await getModulesByCourse(1)
        console.log(courseModules)

        const newId = await createModule(1, "Test Module", "Demo description", 30.00)
        console.log("Inserted Module ID:", newId)

        const updatedRows = await updateModule(newId, "Test Module Updated", "Updated description", 35.00)
        console.log("Updated Rows:", updatedRows)

        const statusRows = await updateModuleStatus(newId, "in_progress")
        console.log("Status Updated Rows:", statusRows)

        const deletedRows = await deleteModule(newId)
        console.log("Deleted Rows:", deletedRows)
    } catch (error) {
        console.log("ERROR:", error.message)
    } finally {
        await db.end()
    }
}

main()
