import mongoose from 'mongoose';
export default mongoose.model('WebhookEvent',new mongoose.Schema({eventId:{type:String,unique:true,required:true},eventType:String,receivedAt:{type:Date,default:Date.now}}));
