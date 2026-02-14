const mongoose = require("mongoose");

async function connectDB(){

    try{
       await mongoose.connect(process.env.MONGO_URI)
       console.log("database is connencted")
    }

    catch(err){
        console.log("database connection errror", err)
    }

}

module.exports = connectDB;