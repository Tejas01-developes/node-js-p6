import { Timestamp } from 'mongodb';
import mongoose from 'mongoose';





const database=mongoose.Schema({
    name:{
        type:String,
        require:true
    },
    email:{
        type:String,
        require:true,
        unique:true
    },
    password:{
        type:String,
        require:true
    },
    
},{timestamps:true})

export default mongoose.model("usersss",database)


