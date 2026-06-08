var express = require('express'),
path = require('path');

var app = express();

app.set('view engine', 'pug');
app.set('views', path.join(__dirname, '/views'));

var notFound= function(req, res, next) {
    res.statusCode= 404;
    res.description = "Not Found";
    res.render('404')
    
};

var errorHandler = function(err, req, res, next) {
    console.log(err);
    res.statusCode= 500;
    res.description = "Internal Server Error";
    res.render('500');
    
};


app.get('/', function(req, res) {
   res.send("this is the home page");
});

app.get('/login', function(req, res) {
   res.render('login');
});

app.get('/logout', function(req, res) {
   res.render('logout');
});

app.use(notFound);
app.use(errorHandler);

app.listen(3000);

console.log("Express server running at http://localhost:3000/");