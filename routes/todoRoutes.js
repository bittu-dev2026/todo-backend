const express = require("express");
const router = express.Router();
const todoController = require("../controllers/todoController");

// find all list
router.get(
    "/",
    todoController.getTodos
);
// find by id
router.get(
    "/:id",
    todoController.getTodo
);
// create url
router.post(
    "/",
    todoController.createTodo
);
// update
router.put(
    "/:id",
    todoController.updateTodo
);
// delte
router.delete(
    "/:id",
    todoController.deleteTodo
);

module.exports = router;