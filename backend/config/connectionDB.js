import mongoose from "mongoose";


const connected=async()=>{
    try {
        await mongoose.connect(process.env.MONGO_URL)
        console.log("DB connected successfully")
    } catch (err) {
        console.log("DB is not❌❌ conntcted")
        
    }
}

export default connected;

