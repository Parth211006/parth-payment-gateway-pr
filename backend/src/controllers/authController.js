import bcrypt from 'bcryptjs';import jwt from 'jsonwebtoken';import User from '../models/User.js';import {env} from '../config/env.js';
const token=u=>jwt.sign({id:u._id},env.jwtSecret,{expiresIn:'7d'});const safe=u=>({id:u._id,name:u.name,email:u.email,role:u.role});
export async function register(req,res){const {name,email,password}=req.body;if(await User.findOne({email}))return res.status(409).json({success:false,message:'Email already registered'});const user=await User.create({name,email,passwordHash:await bcrypt.hash(password,12)});res.status(201).json({success:true,token:token(user),user:safe(user)});}
export async function login(req,res){const user=await User.findOne({email:req.body.email});if(!user||!await bcrypt.compare(req.body.password,user.passwordHash))return res.status(401).json({success:false,message:'Invalid email or password'});res.json({success:true,token:token(user),user:safe(user)});}
export async function me(req,res){res.json({success:true,user:safe(req.user)});}
