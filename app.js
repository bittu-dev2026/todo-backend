const express=require("express");
const cors = require("cors");
const todoRoutes=require("./routes/todoRoutes");
const app=express();
// Enable CORS
app.use(
  cors({
    origin: "http://localhost:5173"
  })
);

app.use(express.json());
app.use("/todos",todoRoutes);
module.exports=app;