import express, { json } from 'express';
import http from 'http';
import './mongo.js'
import router from './routes.js';
import cors from 'cors'
import './cors.js';
import cookieparser from 'cookie-parser';
const app=express();

app.use(cookieparser());
app.use(express.urlencoded({extended:true}))
app.use(json());
app.use(cors())
const server=http.createServer(app);
app.use("/apis",router)











server.listen(4000,()=>{
    console.log("server started on the port 4000")
})
