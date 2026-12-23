const mysql= require('mysql2/promise')
const dotenv= require('dotenv')
dotenv.config()

 const db=  mysql.createPool({
            host: process.env.DB_HOST,
            port: process.env.DB_PORT || 3306,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            database: process.env.DB_APPDB
        })

async function displayAllUsers(){

    try{
         const [rows]= await db.execute("SELECT * FROM users")
         console.log(rows)

          
    }
    
    catch(err){
        console.log("Error:",err.message)
    }
}

async function getUserByID(id){
    try{
        const sql = "SELECT * FROM users WHERE id = ?"
        const [rows] = await db.execute(sql, [id])
        return rows[0] || null    
    }
    catch(err){
        console.log("Error:",err)
    }
}


async function updatePassword(id,password){
    try{
        const sql = "UPDATE users SET passwd=? WHERE id=?"
        const [result] = await db.execute(sql, [password, id])
        return result.affectedRows   
     }
    catch(err){
        console.log("Error:",err)
    }

}

async function getUserByEmail(email) {
    try {
        const sql = "SELECT * FROM users WHERE email = ?"
        const [rows] = await db.execute(sql, [email])
        return rows[0] || null
    }
    catch(err) {
        console.log("ERROR:", err)
    }
}

async function main(){

    try{
        console.log("_______------________--------_________ALL Users_____________-----------________")
            await displayAllUsers()
        console.log("____________--------___________-------_______________---------___________-------__________")

        console.log("\n_______------________--------_________User with id =1_____________-----------________")

          const result= await  getUserByID(1)
          console.log(result)
        console.log("____________--------___________-------_______________---------___________-------__________")

        console.log("\n_______------________--------_________update Password_____________-----------________")

       const res= await  updatePassword(1,"Krish@334")
       console.log(res)
        console.log("____________--------___________-------_______________---------___________-------__________")



        console.log("\n_______------________--------_________get user by email_____________-----------________")

        const email = 'nilesh@gmail.com'
        const user = await getUserByEmail(email)
        if (user != null)
           console.log("Found:", user)
        else
           console.log("User Not Found")

    }
    catch(err){
        console.log("Error:",err)

    }
    finally{
        await db.end()
    }
}

main()