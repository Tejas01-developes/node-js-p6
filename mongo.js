import mongoose from 'mongoose'


export const db =mongoose.connect("mongodb://127.0.0.1:27017/caching");
console.log("mongodb connected")