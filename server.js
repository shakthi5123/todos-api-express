import express from "express"
import todosRouter from "./routes/todos.js"

const app = express()
const port = 3000

app.use(express.json())
app.use("/todos", todosRouter)

app.listen(port, (req, res) => {
    console.log(`Server is running on port http://localhost${port}`)
})