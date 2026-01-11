import jwt from 'jsonwebtoken';

export const accessfilter=(req,resp,next)=>{

const accesstoken=req.header.authorization?.split(" ")[1];

if(!accesstoken){
    return resp.json({message:"no token"})
}
jwt.verify(cookietoken,process.env.ACCESS_TOKEN,(err,decode)=>{
    if(err){
        return resp.json({message:"token is invalid"})
    }
    const user=decode;
    next();
})


}