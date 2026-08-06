const todoModel = require("../models/todoModel");

// find all list
function getTodos(req,res){
    todoModel.getAllTodos((error,results)=>{
        if(error){
            return res.status(500).json({
                message:"Database error"
            });
        }
        res.json(results);
    });
}
// find by id
function getTodo(req,res){
    const id = req.params.id;
    todoModel.getTodoById(id,(error,result)=>{
        if(error){
            return res.status(500).json({
                message:"Database error"
            });
        }
        if(result.length === 0){
            return res.status(404).json({
                message:"Todo not found"
            });
        }
        res.json(result[0]);
    });
}
// create list
function createTodo(req,res){
    const {title}=req.body;
    if(!title){
        return res.status(400).json({
            message:"Title required"
        })
    }
    todoModel.createTodo(
        {title},
        (error,result)=>{
        if(error){
            return res.status(500).json({
                message:"Database error"
            });
        }
        res.status(201).json({
            message:"Todo created",
            id:result.insertId,
            title:title
        });
    });
}
// update list
function updateTodo(req,res){
    const id=req.params.id;
    const {
        title,
        completed
    }=req.body;
    todoModel.updateTodo(
        id,
        {
            title,
            completed
        },
        (error,result)=>{
        if(error){
            return res.status(500).json({
                message:"Database error"
            });
        }
        if(result.affectedRows===0){
            return res.status(404).json({
                message:"Todo not found"
            });
        }
        res.json({
            message:"Todo updated"
        });
    });
}

// delte
function deleteTodo(req,res){
    const id=req.params.id;
    todoModel.deleteTodo(
        id,
        (error,result)=>{
        if(error){
            return res.status(500).json({
                message:"Database error"
            });
        }
        if(result.affectedRows===0){
            return res.status(404).json({
                message:"Todo not found"
            });
        }
        res.json({
            message:"Todo deleted"
        });
    });
}

module.exports={
    getTodos,
    getTodo,
    createTodo,
    updateTodo,
    deleteTodo
};