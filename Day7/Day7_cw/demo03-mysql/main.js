// nodejs mysql connectivity

// import mysql2 package & collect all exported symbols in "mysql" object.
const mysql = require('mysql2/promise')
const dotenv = require('dotenv')
dotenv.config() // loads .env contents into process's environment

async function displayAllUsers() {
    try {
        // establish db connection
        /*
        // bad programming practice -- to hardcode server/appln config in js file code
        const db = await mysql.createConnection({
            host: "localhost",
            port: 3306,
            user: "nilesh",
            password: "nilesh",
            database: "mern_db"
        })
        */
       const db = await mysql.createConnection({
            host: process.env.DB_HOST,
            port: process.env.DB_PORT || 3306,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            database: process.env.DB_APPDB
        })
        // port: process.env.DB_PORT || 3306 -- if process.env.DB_PORT is found/defined,
        //  then assign it to "port"; otherwise assign 3306 to "port".

        // execute sql query on db and collect result
        const [rows, cols] = await db.execute("SELECT * FROM users")
        // display the result
        console.log(rows) // assign: display all records one by one using loop
        console.log("---------------------------------------")
        console.log(cols)
        // close the db connection
        await db.end()
    } catch(err) {
        // handle the error if any
        console.log("ERROR:", err.message)
    }
}

console.log("main begins!")
displayAllUsers()
console.log("main goodbye!")

