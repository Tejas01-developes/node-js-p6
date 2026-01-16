import express, { json } from 'express';
import http from 'http';
import './mongo.js'
import './radis.js';
import router from './routes.js';
import cors from 'cors'
import cookieParser from 'cookie-parser';
const app=express();
app.use(cors({
    origin:"http://localhost:5173",
    methods:['GET','POST','PUT','DELETE','OPTIONS'],
    credentials:true,
    allowedHeaders:["Content-Type","Authorization"]
}))
app.use(cookieParser());
app.use(express.urlencoded({extended:true}))
app.use(json());

const server=http.createServer(app);
app.use("/apis",router)











server.listen(4000,()=>{
    console.log("server started on the port 4000")
})
