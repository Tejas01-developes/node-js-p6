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
    const user=decode;
   
   
})
const access=accesstoken(user.email)
return resp.json({access:access})

}