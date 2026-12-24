const express = require('express')
const dotenv = require('dotenv')
const path = require('path')
dotenv.config({ path: path.join(__dirname, '.env') })
const db = require('./db')

const app = express()
app.use(express.json())

app.get("/books", async (req, res) => {
    const sql = "SELECT * FROM books"
    const [rows] = await db.execute(sql)
    res.json(rows)
})

//get book by id

app.get("/books/:bookid", async (req, res) => {
    const sql = "SELECT * FROM books WHERE id=?"
    const [rows] = await db.execute(sql, [req.params.bookid])
    if (rows[0])
        res.json(rows[0])
    else
        res.json("Book Not Found")
})

//insert book 
app.post("/books", async (req, res) => {
    const sql = "INSERT INTO books VALUES(?,?,?,?,?)"
    const { id, name, author, subject, price } = req.body
    const [result] = await db.execute(sql, [id, name, author, subject, price])
    res.json({ message: "Book Saved", affectedRows: result.affectedRows })
})


app.put("/books/:bookid", async (req,res)=>{
    const sql = "UPDATE books SET name=?, author=?, subject=?, price=? WHERE id=?"
    const {name, author, subject, price} = req.body
    const [result] = await db.execute(sql, [name, author, subject, price, req.params.bookid])
         if(result.affectedRows === 1)
        res.json("Book Updated")
    else
        res.json("Book Not Updated")
})

app.patch("/books/:bookid/changeprice/:newprice", async (req, res) => {
    const sql = "UPDATE books SET price=? WHERE id=?"
    const [result] = await db.execute(sql, [req.params.newprice, req.params.bookid])
    if(result.affectedRows === 1)
        res.json("Book Price Updated")
    else
        res.json("Book Price Not Updated")
})

app.delete("/books/:bookid", async (req, res) => {
    const sql = "DELETE FROM books WHERE id=?"
    const [result] = await db.execute(sql, [req.params.bookid])
    if (result.affectedRows === 1)
        res.json("Book Deleted")
    else
        res.json("Book Not Deleted")
})

app.delete("/books/:bookid", async (req, res) => {
    const sql = "DELETE FROM books WHERE id=?"
    const [result] = await db.execute(sql, [req.params.bookid])
    if(result.affectedRows === 1)
        res.json("Book Deleted")
    else
        res.json("Book Not Deleted")
})

const port = process.env.PORT || 4000
app.listen(port, (err) => {
    if (!err)
        console.log(`Server started at ${port}`)
    else
        console.log("failed to start server ERROR:", err)
})
