const mongoose = require('mongoose');

const URI = "mongodb+srv://santoshkoganole_db_user:spxl3CfqFZEMjPGx@cluster0.saguixp.mongodb.net/devConnect"

const connectDB = async () =>{
    await mongoose.connect(URI)
}

module.exports = connectDB;

