import mongoose from 'mongoose';
const address=new mongoose.Schema({name:String,phone:String,address:String,city:String,state:String,postalCode:String,country:String},{_id:false});
const schema=new mongoose.Schema({name:{type:String,required:true},email:{type:String,required:true,unique:true,lowercase:true},passwordHash:{type:String,required:true},role:{type:String,enum:['customer','admin'],default:'customer'},savedAddresses:[address]},{timestamps:true});
export default mongoose.model('User',schema);
