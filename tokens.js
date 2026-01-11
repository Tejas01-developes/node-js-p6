import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
dotenv.config();
export const accesstoken=(user)=>{
    return jwt.sign(
        {email:user.email},
        process.env.ACCESS_TOKEN,
        {expiresIn:"15m"}
    )
}


export const refreshtoken=(user)=>{
    return jwt.sign(
        {email:user.email},
        process.env.REFRESH_TOKEN,
        {expiresIn:"7d"}
    )
}


   
