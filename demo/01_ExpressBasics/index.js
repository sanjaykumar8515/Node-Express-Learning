var express = require('express');
var app = express();

app.get('/', function(req,res){
    res.send('Welcome to Express.js');
});

app.get('/employee', function(req, res){
    res.send('Welcome to Employee page');
});

app.get('/employee/create', function(req,res){
    res.send('Welcome to Employee Create page');
});

app.listen(3000);

console.log("Express server running at http://localhost:3000/");