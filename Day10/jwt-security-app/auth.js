const jwt = require('jsonwebtoken')
require('dotenv').config()
const {success, error} = require('./util')

const authenticate = (req, res, next) => {
    const token = req.headers.authorization?.split(" ")[1]
    // if no token found, in authorization header, return error
    if(!token) {
        res.json(error("Invalid token"))
        return
    }
    // verify the token and if valid, save the payload into a new "user" field of req
    req.user = jwt.verify(token, process.env.JWT_SECRET)
    console.log("new req:", req.url, " by user ", req.user)

    next()
}

module.exports = { authenticate }
