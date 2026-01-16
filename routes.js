import express from 'express';
import { login, register } from './controller.js';
import { cookiefilter } from './cookiefilter.js';


const router=express.Router();
router.post("/register",register);
router.post("/login",login)
router.post("/refresh",cookiefilter);


export default router;