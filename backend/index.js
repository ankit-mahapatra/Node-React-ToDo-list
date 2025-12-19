import express from "express";
import { collectionName, connection } from "./dbconfig.js";

const app = express();   // <-- create app first

app.use(express.json());


app.post("/add-task",async(req,res)=>{
    const db = await connection();
    const collection = await db.collection(collectionName);
    const result = await collection.insertOne(req.body);
    res.send("working...");
})

app.get("/",(req,res)=>{
    res.send({
        message:"Basic API's Done",
        sucess: true
    })
})
app.listen(3200);