
const mongoose = require('mongoose');


const connectionDB = async () =>{

    try{
        await mongoose.connect(process.env.MONGO_URL)
        console.log("Mongoose Connect successfully...");
    }
    catch(err){
        console.log(err);
    }
    
}

module.exports=connectionDB;