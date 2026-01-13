const mongoose = require('mongoose');

const connectDB = async()=>{
    try{
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("mongodb connected");    
    }catch(err){
        console.log("DB error",err);
        process.exit(1);
    }
};

module.exports = connectDB;