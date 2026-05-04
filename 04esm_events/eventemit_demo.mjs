import EventEmitter from "events";

const getMessages=()=>{
    const msgEmitter= new EventEmitter();
    setTimeout(()=>{
        msgEmitter.emit('begin');
        msgEmitter.emit('message', 'node.js');
        msgEmitter.emit('message', 'express.js');
        msgEmitter.emit('end',2);
    }, 3000);
    return msgEmitter;
};

const result = getMessages();

result.on('begin', ()=>{
    console.log("Begin...");
});

result.on('message', (msg)=>{
    console.log("Received Message-> " + msg);
}); 

result.on('end', (num)=>{
    console.log("Got  " + num + " message events.");    
})

console.log("Waiting for emitted messages...");