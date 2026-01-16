import { createClient } from "redis";


const redisclient=createClient({
    url:"redis://127.0.0.1:6379"
})


redisclient.on("error",(err)=>{
    console.log("redis error",err)
})

await redisclient.connect();

export default redisclient