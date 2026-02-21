import mongoose from "mongoose";

const blogschema=new  mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    image:{
        type:String
    },
    category:{
        type:String,
        required:true
    },
    description:{
        type:String,
        required:true
    },
    author:{
        id:{type:mongoose.Schema.Types.ObjectId,ref:"User"},
        name:{
            type:String,
            required:true
        },
        image:{
            type:String
        }
    }

},{timestamps: true})

const blog=mongoose.model("Blog",blogschema)
export default blog;