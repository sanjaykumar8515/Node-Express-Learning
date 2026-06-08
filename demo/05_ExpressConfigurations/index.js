var express = require('express');

var app = express();

var env = process.env.NODE_ENV || 'production';

if(env=='production'){
    app.set('title', 'Demo Application - Production');
}else if(env=='development'){
    app.set('title', 'Demo Application - Development');
}

app.get('/', function(req,res){
    if(env=='development'){
        console.log("Debugg Message.....")
    }else if(env=='production'){
         res.send('Title is '+app.get('title'));
    }
});

app.listen(3000);

console.log("Express server running at http://localhost:3000/");    