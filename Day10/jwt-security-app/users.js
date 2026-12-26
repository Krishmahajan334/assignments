const express = require('express')
const db = require('./db')
const router = express.Router()
const jwt = require('jsonwebtoken')
require('dotenv').config()
const {success, error} = require('./util')

// POST /users/signin
//  req     body { email, password }
//  resp    status: success, data: {token, user details}
//       OR status: error, message: "Invalid email or password"
router.post("/signin", async (req, res) => {
    // get email & passwd from req body validate it in database
    const {email, password} = req.body
    const sql = "SELECT * FROM users WHERE email=?"
    const [rows] = await db.execute(sql, [email])
    // if no user found in db for given email, return error
    if (rows.length == 0) {
        res.json(error("Invalid email or password"))
        return
    }
    // if user found in db, compare its password
    const user = rows[0]
    if(user.passwd === password) {
        // if password match, create jwt token and return it to client
        const token = jwt.sign({id: user.id, role: user.role}, process.env.JWT_SECRET)
        res.json(success({token, id: user.id, name: user.name, email: user.email}))
    } else
        // if password doesn't match, return error
        res.json(error("Invalid email or password"))
})

module.exports = router
