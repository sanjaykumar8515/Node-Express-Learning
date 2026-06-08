var express = require('express');

var app = express();

app.get('/employee/:id', function(req,res){
    res.send('Employee Id is: ' + req.params.id);
});

app.listen(3000);

console.log("Express server running at http://localhost:3000/");    