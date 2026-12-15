require("dotenv").config();
const express = require("express");
const connectDB = require("./config/database");

const app = express();

const User = require("./models/user")
app.post("/signup", async (req, res) => {
  const user = new User({
    firstName: "Santosh",
    lastName: "Koganole",
    emailId: "Santosh.koganole@yahoo.com",
    password: "Welcome@123",
    age: 37,
    gender: "Male",
  });

  try {
    await user.save();
    res.send("User added successfully");
  } catch (err) {
    res.status(400).send("Error saving the user: " + err.message);
  }
});

connectDB()
  .then(() => {
    console.log("Database connection established...");
    app.listen(3001, () => {
      console.log("Server is successfully listenin on port 3001");
    });
  })
  .catch((err) => {
    console.log("Databae connection failed!!");
  });
