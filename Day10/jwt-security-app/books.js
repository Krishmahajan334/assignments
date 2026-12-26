const express = require('express')
const db = require('./db')
const router = express.Router()
require('dotenv').config()
const {success, error} = require('./util')
const {authenticate} = require('./auth')

router.get("/", authenticate, async(req, res) => {
    const sql = "SELECT * FROM books"
    const [rows] = await db.execute(sql)
    res.json(success(rows))
})

module.exports = router
