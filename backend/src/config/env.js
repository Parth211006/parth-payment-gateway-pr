import dotenv from 'dotenv';
dotenv.config();
const required=['MONGODB_URI','PAYPAL_MODE','PAYPAL_CLIENT_ID','PAYPAL_CLIENT_SECRET','JWT_SECRET','CLIENT_ORIGIN'];
for (const key of required) {
  const value=process.env[key];
  if (!value || /YOUR_|replace-with|CHANGE_ME/i.test(value)) throw new Error(`Missing or placeholder environment variable: ${key}. Configure backend/.env using .env.example.`);
}
if (!['sandbox','live'].includes(process.env.PAYPAL_MODE)) throw new Error('PAYPAL_MODE must be sandbox or live.');
if (process.env.JWT_SECRET.length<32) throw new Error('JWT_SECRET must be at least 32 characters.');
export const env={nodeEnv:process.env.NODE_ENV||'development',port:Number(process.env.PORT||5000),mongoUri:process.env.MONGODB_URI,paypalMode:process.env.PAYPAL_MODE,paypalClientId:process.env.PAYPAL_CLIENT_ID,paypalClientSecret:process.env.PAYPAL_CLIENT_SECRET,paypalWebhookId:process.env.PAYPAL_WEBHOOK_ID||'',paypalReceivingAccount:process.env.PAYPAL_RECEIVING_ACCOUNT||'',jwtSecret:process.env.JWT_SECRET,clientOrigin:process.env.CLIENT_ORIGIN};
