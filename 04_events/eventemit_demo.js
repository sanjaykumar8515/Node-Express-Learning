var EventEmitter = require('events').EventEmitter;

var getMessages= function(){
    var msgEmitter= new EventEmitter();
    setTimeout(function(){
        msgEmitter.emit('begin');
        msgEmitter.emit('message', 'node.js');
        msgEmitter.emit('message', 'express.js');
        msgEmitter.emit('end',2);
    }, 3000);
    return msgEmitter;
};

//user of getMessages API - Subscriber

var result = getMessages();

result.on('begin', function(){
    console.log("Begin...");
});

result.on('message', function(msg){
    console.log("Received Message-> " + msg);
});

result.on('end', function(num){
    console.log("Got  " + num + " message events.");
});

console.log("Waiting for emitted messages...");