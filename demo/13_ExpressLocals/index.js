var express = require('express'),
path = require('path');

var app = express();

app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'pug');
app.use(express.static(path.join(__dirname, 'public')));

app.get('/news', function(req, res) {
    res.render('news');
});

app.get('/sports', function(req, res) {
    res.render('sports');
});

app.get('/weather', function(req, res) {
    res.render('weather');
});


app.locals.companyName = "Wipro Digital";
app.locals.timeData = { datetime: new Date().toUTCString() };

app.listen(3000);

console.log("Express server running at http://localhost:3000/");