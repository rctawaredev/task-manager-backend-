import express from "express";
import pool from "./db.js";

const app = express();

app.use(express.json());

const PORT = Number(process.env.PORT || 3000);

// Database connection test
async function testConnection() {
    try {
        const result = await pool.query("SELECT NOW()");
        console.log("Database connected successfully");
        console.log(result.rows);
    } catch (error) {
        console.error("Database connection failed", error.message);
    }
}

testConnection();

// Home route
app.get("/", (req, res) => {
    res.send("Welcome to Task Manager API");
});

// Create a task
app.post("/tasks", async (req, res) => {
    try {
        const { title, description, priority = "medium" } = req.body ?? {};

        // Title validation
        if (typeof title !== "string" || !title.trim()) {
            return res.status(400).json({
                message: "Title is required"
            });
        }

        // Priority validation
        const allowedPriorities = ["low", "medium", "high"];

        if (!allowedPriorities.includes(priority)) {
            return res.status(400).json({
                message: "Priority must be low, medium or high"
            });
        }

        // Insert task into database
        const result = await pool.query(
            `INSERT INTO tasks (title, description, priority)
             VALUES ($1, $2, $3)
             RETURNING *`,
            [title.trim(), description, priority]
        );

        res.status(201).json(result.rows[0]);

    } catch (error) {
        console.error(error.message);

        res.status(500).json({
            message: "Something went wrong"
        });
    }
});

// Get all tasks
app.get("/tasks", async (req, res) => {
    try {
        const result = await pool.query(
            "SELECT * FROM tasks ORDER BY id ASC"
        );

        res.status(200).json(result.rows);

    } catch (error) {
        console.error(error.message);

        res.status(500).json({
            message: "Something went wrong"
        });
    }
});


app.get("/tasks/:id", async(req, res)=> {
    try {
        const {id}= req.params
        const result= await pool.query(
            `SELECT * FROM tasks WHERE id= $1`,
            [id]
        )

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.status(200).json(result.rows[0])
    } catch (error){
        return res.status(500).json({message:"Something Went Wrong"})
    }
   
})

app.patch('/tasks/:id', async (req,res)=> {
    try {
        const id= req.params.id;
        const status= req.body?.status

        const allowedStatuses=[
        'pending', 'in_progress', 'done'
        ]

        if(!allowedStatuses.includes(status)){
            return res.status(400).json({
                error: "enter status in pending, in_progress or done"
            })
        }
            

        const result= await pool.query(`
        UPDATE tasks SET status=$1, updated_at=NOW()
        WHERE id= $2
        RETURNING *
        ` ,
        [status, id]
    )
    
        if(result.rows.length===0){
            return res.status(404).json({
                message: "Task not found"
            })
        }

        res.status(200).json(result.rows[0])


    } catch (error) {
        console.error(error.message);

        res.status(500).json({
            message: "Something went wrong"
        });
    }
    
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at PORT ${PORT}`);
});