import {Message} from "./message.mjs";

const results= new Message();

results.on('message', (msg)=>{
    console.log("Received Message-> " + msg);
});
results.on('end', (num)=>{
    console.log("Got  " + num + " message events.");
});
results.on('begin', ()=>{
    console.log("Begin...");
});

console.log("Waiting for emitted messages...");