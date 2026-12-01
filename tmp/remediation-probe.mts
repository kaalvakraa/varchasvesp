import {testApp} from '../apps/api/test/helpers.js';
const t=await testApp(); try {try {console.log(await t.appDb.client`select 1 as connected`);} catch(e) {console.log({code:e.code,message:e.message});}} finally {await t.close();}
