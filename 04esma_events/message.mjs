import EventEmitter from "events";

export class Message extends EventEmitter{
    constructor(){
        super();
        setTimeout(()=>{
            this.emit('begin');
            this.emit('message', 'node.js');
            this.emit('message', 'express.js');
            this.emit('end',2);
        }, 3000);
    }
};