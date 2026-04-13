
import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();
const app = express();
app.use(express.json());

const Orphan = mongoose.model("Orphan", new mongoose.Schema({
 name:String, age:Number, gender:String
}));

app.get("/", (req,res)=>res.send("RUNNING"));

app.get("/api/orphans", async (req,res)=>res.json(await Orphan.find()));

app.post("/api/orphans", async (req,res)=>{
 const d=new Orphan(req.body);
 await d.save();
 res.json(d);
});

mongoose.connect(process.env.MONGO_URI)
.then(()=>app.listen(process.env.PORT||10000))
.catch(err=>console.log(err));
