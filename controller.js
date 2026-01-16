import database from './schema.js';
import bcrypt from'bcrypt';
import { accesstoken, refreshtoken } from './tokens.js';
import redis from './radis.js';


export const register=async(req,resp)=>{
    const{email,name,password}=req.body;
    const hash=await bcrypt.hash(password,10);
const user=await database.create({
    name:name,
    email:email,
    password:hash
})
return resp.status(200).json({success:true,message:"user inserted"})
}


export const login=async(req,resp)=>{
const{email,password}=req.body;
if(!email || !password){
    return resp.status(400).json({success:false,message:"no data"})
}
const find=await database.findOne({email});
if(!find){
    return resp.status(400).json({success:false,message:"email not found"})
}

const compare=await bcrypt.compare(password,find.password)
if(!compare){
    return resp.status(400).json({success:false,message:"password is wrong"})
}
await redis.setEx(
    `session:${email}`,
    60 * 60,
    JSON.stringify({
        email:email,
        loggedIn:true
    })
)
// const access=accesstoken({email})
const refresh=refreshtoken({email})
// console.log("access",access);
console.log("refresh",refresh)

resp.cookie("refresh",refresh,{
    httpOnly:true,
    secure:true,
    path:"/",
    sameSite:"Lax"
})

// return resp.status(200).json({success:true,message:"login done",access:access})
return resp.status(200).json({success:true,message:"login done"})

}