import mongoose from 'mongoose';
const variant=new mongoose.Schema({size:{type:Number,min:6,max:12,required:true},color:{type:String,required:true},stock:{type:Number,min:0,default:0}},{_id:true});
const schema=new mongoose.Schema({name:{type:String,required:true},brand:{type:String,required:true},category:{type:String,enum:['Sneakers','Formal','Boots','Sandals','Sports/Running','Loafers'],required:true},description:String,price:{type:Number,required:true,min:0},currency:{type:String,default:'USD'},images:[String],colors:[String],variants:[variant]},{timestamps:true});
export default mongoose.model('Shoe',schema);
