const express = require('express')
require('dotenv').config()
const usersRouter = require('./users')
const booksRouter = require('./books')
const {success, error} = require('./util')

const app = express()
app.use(express.json())
app.use("/users", usersRouter)
app.use("/books", booksRouter)

// error handling middleware 
//  executed only of exception occurs
app.use((err, req, res, next) => {
    console.log("ERROR:", err)
    res.json(error(err.message))
})

app.listen(process.env.PORT, (err) => {
    console.log(`server started at port ${process.env.PORT}`)
})
