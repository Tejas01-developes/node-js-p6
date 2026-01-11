import jwt from 'jsonwebtoken';

export const cookiefilter=(req,resp,next)=>{

const cookietoken=req.cookies.refresh;

if(!cookietoken){
    return resp.json({message:"no token"})
}
jwt.verify(cookietoken,process.env.REFRESH_TOKEN,(err,decode)=>{
    if(err){
        return resp.json({message:"token is invalid"})
    }
    const user=decode;
    next();
})


}