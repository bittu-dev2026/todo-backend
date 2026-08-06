const db = require("../config/database");

// get all todos list
function getAllTodos(callback) {
    const query = "SELECT * FROM todos";
    db.query(query, callback);
}
//find single todo
function getTodoById(id, callback) {
    const query = `
        SELECT * FROM todos
        WHERE id = ?
    `;
    db.query(query, [id], callback);
}
// post todo
function createTodo(todo, callback) {
    const query = `
        INSERT INTO todos(title)
        VALUES(?)
    `;
    db.query(
        query,
        [todo.title],
        callback
    );
}
// update todo
function updateTodo(id, todo, callback) {
    const query = `
        UPDATE todos
        SET title=?, completed=?
        WHERE id=?
    `;
    db.query(
        query,
        [
            todo.title,
            todo.completed,
            id
        ],
        callback
    );
}
// delete todo
function deleteTodo(id, callback) {
    const query = `
        DELETE FROM todos
        WHERE id=?
    `;
    db.query(
        query,
        [id],
        callback
    );}

module.exports = {
    getAllTodos,
    getTodoById,
    createTodo,
    updateTodo,
    deleteTodo
};