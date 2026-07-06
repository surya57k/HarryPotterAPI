require("dotenv").config();

const express = require("express");

const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");

const characterRoutes=require("./routes/characterRoutes");

const houseRoutes = require("./routes/houseRoutes");

const studentRoutes = require("./routes/studentRoutes");

const staffRoutes = require("./routes/staffRoutes");

const app = express();

connectDB();

app.use(express.json());

app.use(authRoutes);

app.use(characterRoutes);

app.use(houseRoutes);

app.use(studentRoutes);

app.use(staffRoutes);

app.get("/",(req,res)=>{
    res.send("Harry Potter API Running");
});

app.listen(process.env.PORT,()=>{
    console.log("Server Started");
});