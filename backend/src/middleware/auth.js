import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import {env} from '../config/env.js';
export async function protect(req,res,next){try{const token=(req.headers.authorization||'').replace(/^Bearer /,'');if(!token) return res.status(401).json({success:false,message:'Authentication required'});const data=jwt.verify(token,env.jwtSecret);req.user=await User.findById(data.id).select('-passwordHash');if(!req.user)return res.status(401).json({success:false,message:'User no longer exists'});next();}catch(e){res.status(401).json({success:false,message:'Invalid or expired token'});}}
export function adminOnly(req,res,next){if(req.user?.role!=='admin')return res.status(403).json({success:false,message:'Admin access required'});next();}
