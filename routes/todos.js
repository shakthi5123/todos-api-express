import express from "express"
const router = express.Router()

let todos = {
    1: {task : "Go to the Gym", completed : false},
    2: {task : "Learn Modular Routing", completed : false}
}

// Get all todos
router.get("/", (req, res) => {
    res.json(todos)
})

// Add a new todo
router.post("/", (req, res) => {
    const newId = Date.now()
    todos[newId] = req.body
    res.status(201).json({ ...todos[newId], ...req.body})
})

// Mark a todo as completed
router.patch("/:id", (req, res) => {
    const id = req.params.id
    if (!todos[id]) return res.status(404).send("Todo Not Found")

    todos[id] = { ...todos[id], ...req.body}
    res.json[todos[id]]
});

// Delete a todo
router.delete("/:id", (req, res) => {
    const id = req.params.id
    if(!todos[id]) return res.status(404).send("Todo Not Found");

    delete todos[id]
    res.send(`Todo with ID ${id} deleted`)
})



export default router;