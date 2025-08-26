

const mongoose = require("mongoose");

const connectDb = async() => {
    try{
        await mongoose.connect("mongodb+srv://almakkahmalikkhan:eventManagement@cluster0.4wmhmsy.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0")
    //  await mongoose.connect("mongodb+srv://Almakkahmalik:123pass@cluster0.feox1oh.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0")
     console.log("mangodb connected successfully");
    }
    catch(error){
    console.log("error connecting" , error);
    }
}

module.exports = connectDb;