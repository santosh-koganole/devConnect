
const express = require('express');
const app = express();

const {adminAuth,userAuth} = require("./middlewares/auth")

app.use("/admin",adminAuth);

app.get("/user/login",userAuth,(req,res)=>{
    res.send("User login successfully");
})


app.get("/user",userAuth,(req,res)=>{
    res.send("User data sent");
})

app.get("/admin/getAllData",(req,res)=>{
    res.send("All data sent")
})

app.get("/admin/deleteUser",(req,res)=>{
    res.send("Deleted a user")
})

app.get("/getUserData",(req,res)=>{
    try{
        //Logic to DB call and get user data
        throw new Error("dsfdsfsdfsd");
        res.send("User Data Sent")
    } catch(err){
        res.status(500).send("Something went wrong, Contact support team");
    }

})
app.use("/",(err,req,res,next)=>{
    if(err){
        res.status(500).send("Something went wrong");
    }
})

app.listen(3000,()=>{
    console.log("Server is successfully listenin on port 3000")
});