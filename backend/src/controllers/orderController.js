import Order from '../models/Order.js';
export async function mine(req,res){const orders=await Order.find({user:req.user._id}).sort({createdAt:-1});res.json({success:true,orders});}
export async function one(req,res){const order=await Order.findOne({_id:req.params.id,user:req.user._id});if(!order)return res.status(404).json({success:false,message:'Order not found'});res.json({success:true,order});}
