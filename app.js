
import express from "express";
import pool from "./db.js";

const app = express();
 
console.log("is app working")

// middle wear
app.use(express.json())


// get all user
app.get("/api/users", async (req,res)=>{
    
   try{
    const [rows] =   await pool.query('select * from users')
   res.json(rows)
   }catch(error){

    res.status(404).json({"message":error.message})

   }
})

// post create a user 

app.post("/api/users", async (req,res)=>{
    
    try{
        const {name,email} = req.body
        if(!name || !email)
            return res.status(400).json({ message: "Name and email are required" });

      const [result]= await pool.query(`insert into users (name,email) values(?,?)`,[name,email])
      
      return res.status(201).json({ id: result.insertId, name, email })
    }catch(err){
          res.status(500).json({ error: err.message });

    }

})

// get user by single id 

app.get("/api/user/:id", async (req,res)=>{

    try{
       const [result] =  await pool.query("select * from users where id = ?",[req.params.id])
       if(result.affectedRows == 0)
            return res.status(404).json({"message":"no user found"})
       res.status(200).json(result[0])
    }catch(err){
        res.status(500).json({"message":err.message})
    }
})


// update

app.put("/api/user/:id", async (req,res)=>{

    try{
        const {name,email} = req.body
        const [result]= await  pool.query("update users set name = ?, email = ? where id = ? ",[name,email,req.params.id])
        if(result.affectedRows ==0)
            return res.status(404).json({"message":"unable to update the user"})
        res.status(200).json({"message":"user updated successfully"})
    }catch(error){
        res.status(500).json({"message":error.message})
    }
})


// delete
app.delete("/api/user/:id", async (req,res)=>{
    try{

       const [result] = await pool.query("delete from users where id  = ?",[req.params.id])
       if(result.affectedRows == 0)
            return res.status(404).json({"message":"user not found"})

       res.status(200).json({"message":"user deleted successfully"})


    }catch(error){
        res.status(500).json({"message":"unable to delete the user"})
    }

})



app.listen(3000,()=>{
    console.log("server listening to the port 3000")
})
