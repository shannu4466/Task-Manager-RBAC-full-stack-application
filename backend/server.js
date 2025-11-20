require('dotenv').config();

const express = require("express")
const cors = require("cors")
require("./models/index")

const app = express()
const PORT = process.env.PORT || 5000

app.use(cors())
app.use(express.json())

const authRoutes = require("./routes/auth")
const taskRoutes = require("./routes/tasks")

app.use('/api/auth', authRoutes)
app.use('/api/tasks', taskRoutes)

app.get('/', (req,res)=>{
    res.send("Running")
})

app.listen(PORT, ()=>console.log(`server running on port ${PORT}`))
