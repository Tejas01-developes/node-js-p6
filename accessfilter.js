import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
dotenv.config();
export const accessfilter=(req,resp,next)=>{

const accesstoken=req.headers.authorization?.split(" ")[1];

if(!accesstoken){
    return resp.json({message:"no token"})
}
jwt.verify(accesstoken,process.env.ACCESS_TOKEN,(err,decode)=>{
    if(err){
        return resp.json({message:"token is invalid"})
    }
    const user=decode;
   
})
next();

}