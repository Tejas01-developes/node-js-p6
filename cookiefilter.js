import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
import { accesstoken } from './tokens.js';
dotenv.config();
export const cookiefilter=(req,resp)=>{

const cookietoken=req.cookies.refresh;

if(!cookietoken){
    return resp.json({message:"no token"})
}
jwt.verify(cookietoken,process.env.REFRESH_TOKEN,(err,decode)=>{
    if(err){
        return resp.json({message:"token is invalid"})
    }
    const user=decode.email;
    const access=accesstoken(user)
    console.log("emaillll",user)
    console.log("accesssss",access)
    return resp.status(200).json({success:true,access:access})
   
})


}