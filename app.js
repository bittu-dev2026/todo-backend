const express=require("express");
const cors = require("cors");
const todoRoutes=require("./routes/todoRoutes");
const app=express();
// Enable CORS
app.use(
  cors({
    origin: process.env.FRONTEND_URL
  })
);

app.use(express.json());
app.use("/todos",todoRoutes);
module.exports=app;