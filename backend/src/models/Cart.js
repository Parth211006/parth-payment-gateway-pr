import mongoose from 'mongoose';
const item=new mongoose.Schema({shoe:{type:mongoose.Schema.Types.ObjectId,ref:'Shoe',required:true},size:Number,color:String,qty:{type:Number,min:1,default:1}},{_id:true});
export default mongoose.model('Cart',new mongoose.Schema({user:{type:mongoose.Schema.Types.ObjectId,ref:'User',unique:true},items:[item]},{timestamps:true}));
