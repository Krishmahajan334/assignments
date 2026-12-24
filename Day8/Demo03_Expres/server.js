const express =require("express")
const dotenv = require("dotenv")
const path = require("path")
dotenv.config({ path: path.join(__dirname, ".env") })

const app = express()
app.use(express.json())

app.get("/", (req, res) => {
    res.send("Hello from get/ api using express")
})


app.get("/greet", (req, res) => {
    res.send("Good morning Bro !!")
})

app.get("/product",(req,res)=>{
    res.json({
        id:1,
        name: "iphone 20",
        price: 150000
    })
})


app.post("/product", (req,res) => {
    console.log("new product received:", req.body)
    res.send("Product Saved")
})

app.listen(process.env.PORT ,(err)=>{

    if(!err)
        console.log(`Server started at ${process.env.PORT}`)
    else
        console.log("failed to start server ERROR:",err)
})