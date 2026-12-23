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

// 1. Get all users
async function getAllUsers() {
    try {
        const [rows] = await db.execute("SELECT * FROM users")
        return rows
    } catch (error) {
        console.log("ERROR:", error.message)
    }
}

// 2. Get user by user_id
async function getUserById(userId) {
    try {
        const sql = "SELECT * FROM users WHERE user_id = ?"
        const [rows] = await db.execute(sql, [userId])
        return rows[0] || null
    } catch (error) {
        console.log("ERROR:", error.message)
    }
}

// 3. Get user by email
async function getUserByEmail(email) {
    try {
        const sql = "SELECT * FROM users WHERE email = ?"
        const [rows] = await db.execute(sql, [email])
        return rows[0] || null
    } catch (error) {
        console.log("ERROR:", error.message)
    }
}

// 4. Create new user
async function createUser(name, email, password, phone, designation, role) {
    try {
        const sql = "INSERT INTO users (name, email, password, phone, designation, role) VALUES (?, ?, ?, ?, ?, ?)"
        const [result] = await db.execute(sql, [name, email, password, phone, designation, role])
        return result.insertId
    } catch (error) {
        console.log("ERROR:", error.message)
    }
}

// 5. Update user details
async function updateUser(userId, name, phone, designation) {
    try {
        const sql = "UPDATE users SET name = ?, phone = ?, designation = ? WHERE user_id = ?"
        const [result] = await db.execute(sql, [name, phone, designation, userId])
        return result.affectedRows
    } catch (error) {
        console.log("ERROR:", error.message)
    }
}

// 6. Update user status
async function updateUserStatus(userId, status) {
    try {
        const sql = "UPDATE users SET status = ? WHERE user_id = ?"
        const [result] = await db.execute(sql, [status, userId])
        return result.affectedRows
    } catch (error) {
        console.log("ERROR:", error.message)
    }
}

// 7. Delete user
async function deleteUser(userId) {
    try {
        const sql = "DELETE FROM users WHERE user_id = ?"
        const [result] = await db.execute(sql, [userId])
        return result.affectedRows
    } catch (error) {
        console.log("ERROR:", error.message)
    }
}

async function main() {
    try {
        // console.log("--- All Users ---")
        // const users = await getAllUsers()
        // console.log(users)

        // console.log("\n--- User By ID (1) ---")
        // const userById = await getUserById(1)
        // console.log(userById)

        // console.log("\n--- User By Email ---")
        // const userByEmail = await getUserByEmail("rohan@sunbeaminfo.com")
        // console.log(userByEmail)

       
        //  const newId = await createUser("Test User", "test@sunbeaminfo.com", "pass@123", "9876543299", "Trainer", "staff")
        // console.log("Inserted User ID:", newId)

        // const updatedRows = await updateUser(newId, "Test User Updated", "9876543200", "Senior Trainer")
        // console.log("Updated Rows:", updatedRows)

        // const statusRows = await updateUserStatus(newId, "inactive")
        // console.log("Status Updated Rows:", statusRows)

        const deletedRows = await deleteUser(8)
        console.log("Deleted Rows:", deletedRows)
    } catch (error) {
        console.log("ERROR:", error.message)
    } finally {
        await db.end()
    }
}

main()
