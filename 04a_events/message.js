var util =require('util');
var EventEmitter = require('events').EventEmitter;

//ES% approach to create a class that inherits from EventEmitter
function Message(){
    var that = this;
    setTimeout(function(){
        that.emit('begin');
        that.emit('message', 'node.js');
        that.emit('message', 'express.js');
        that.emit('end',2);
    }, 3000);
}
util.inherits(Message, EventEmitter);
module.exports = Message;