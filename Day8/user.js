const express = require('express')
const mysql = require('mysql2/promise')
const dotenv = require('dotenv')
const path = require('path')

dotenv.config({ path: path.join(__dirname, '..', '.env') })

const db = mysql.createPool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_APPDB,
    connectionLimit: 10,
    waitForConnections: true
})

const app = express()
app.use(express.json())

// 1. Get all users
app.get('/users', async (req, res) => {
    try {
        const [rows] = await db.execute('SELECT * FROM users')
        res.json(rows)
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

// 2. Get user by email
app.get('/users/email/:email', async (req, res) => {
    try {
        const sql = 'SELECT * FROM users WHERE email = ?'
        const [rows] = await db.execute(sql, [req.params.email])
        if (rows[0])
            res.json(rows[0])
        else
            res.status(404).json('User Not Found')
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

// 3. Get user by user_id
app.get('/users/:userId', async (req, res) => {
    try {
        const sql = 'SELECT * FROM users WHERE user_id = ?'
        const [rows] = await db.execute(sql, [req.params.userId])
        if (rows[0])
            res.json(rows[0])
        else
            res.status(404).json('User Not Found')
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

// 4. Create new user
app.post('/users', async (req, res) => {
    try {
        const sql = 'INSERT INTO users (name, email, password, phone, designation, role) VALUES (?, ?, ?, ?, ?, ?)'
        const { name, email, password, phone, designation, role } = req.body
        const [result] = await db.execute(sql, [name, email, password, phone, designation, role])
        res.status(201).json({ message: 'User Created', user_id: result.insertId })
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

// 5. Update user details
app.put('/users/:userId', async (req, res) => {
    try {
        const sql = 'UPDATE users SET name = ?, phone = ?, designation = ? WHERE user_id = ?'
        const { name, phone, designation } = req.body
        const [result] = await db.execute(sql, [name, phone, designation, req.params.userId])
        if (result.affectedRows === 1)
            res.json('User Updated')
        else
            res.status(404).json('User Not Updated')
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

// 6. Update user status
app.patch('/users/:userId/status/:status', async (req, res) => {
    try {
        const sql = 'UPDATE users SET status = ? WHERE user_id = ?'
        const [result] = await db.execute(sql, [req.params.status, req.params.userId])
        if (result.affectedRows === 1)
            res.json('User Status Updated')
        else
            res.status(404).json('User Status Not Updated')
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

// 7. Delete user
app.delete('/users/:userId', async (req, res) => {
    try {
        const sql = 'DELETE FROM users WHERE user_id = ?'
        const [result] = await db.execute(sql, [req.params.userId])
        if (result.affectedRows === 1)
            res.json('User Deleted')
        else
            res.status(404).json('User Not Deleted')
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

const port = process.env.PORT || 4000
app.listen(port, (err) => {
    if (!err)
        console.log(`Server started at ${port}`)
    else
        console.log('Failed to start server ERROR:', err)
})
