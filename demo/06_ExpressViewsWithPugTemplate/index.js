var express = require('express'),
    path = require('path');

var app = express();

app.set('view engine','pug');
app.set('views', path.join(__dirname, 'views'));

app.get('/', function(req,res){
    res.render('simple');
});

app.get('/employees', function(req,res){
    res.json([
        {name:'John', location :'New York'},
        {name:'Smith', location :'London'},
        {name:'Sara', location :'Paris'}
    ]);
});

app.get('/:viewname', function(req,res){
    res.render(req.params.viewname);
});


app.listen(3000);
console.log("Express server running at http://localhost:3000/");