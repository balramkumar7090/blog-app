import express from "express"
import cors from "cors"
import dotenv from "dotenv"
dotenv.config();
import  connected  from "./config/connectionDB.js"
connected();
import userRoute from "./router/user.routes.js"
import blogRoute from "./router/blog.routes.js";


const app=express();
const port=process.env.PORT;


app.use(express.json())
app.use(cors());
app.use("/user",userRoute)
app.use("/blog",blogRoute)
app.use("/images",express.static('uploads'))

app.get("/",(req,res)=>{
    res.send("hello world")
})


app.listen(port,()=>{
    console.log(`server is running ${port}`)
})