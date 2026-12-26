import {env} from './env.js';
export const paypalBase=env.paypalMode==='live'?'https://api-m.paypal.com':'https://api-m.sandbox.paypal.com';
