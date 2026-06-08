var express = require('express');

var app = express();

app.get('/employee', function(req, res){

    res.send('Employee selected (through query) is '+ req.query.id+ ' and name is '+ req.query.name);
    
});

app.listen(3000);

console.log("Express server running at http://localhost:3000/");