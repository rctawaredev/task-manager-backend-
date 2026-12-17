import express from "express";
import pool from "./db.js";

const app= express();

const PORT= process.env.PORT || 3000;

async function testConnection() {
    try {
        const result = await pool.query("SELECT NOW()");
        console.log("Database connected successfully");
        console.log(result.rows);
    } catch (error) {
        console.log("Database connection failed", error.message);
    }
}

testConnection();

app.listen(PORT,()=>{
    console.log(`server running at PORT ${PORT}`)
})


app.get("/",(req,res)=> {
    res.send("welcome to task manager api")

})