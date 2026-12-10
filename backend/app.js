const express = require('express');

const dotenv = require('dotenv').config();

const connectionDB = require("./DB/db");
const router = require('./routes/userRoute');

const app = express();
const cors = require('cors');

const dns = require("node:dns");

dns.setServers(["8.8.8.8", "8.8.4.4"]);


app.use(express.json());

app.use(cors({
    origin: "https://student-management-system-1-1jsu.onrender.com"
}))

app.use("/api", router);

const serverStart = async () =>{
    try{
        await connectionDB();
        app.listen(process.env.PORT, () =>{
            console.log(`Server Listening on port ${process.env.PORT}`)
        })
    }
    catch(err){
        console.log("Server connection failed");
    }
}

serverStart();
