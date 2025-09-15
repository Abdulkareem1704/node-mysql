
import mysql from "mysql2/promise"


const pool = mysql.createPool({
    "host":"localhost",
    "user":"root",
    "password1":"abdulkareem1234",
    "database":"user_db"
})


export default pool;

console.log("db connected successfully")