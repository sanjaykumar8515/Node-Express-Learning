var express = require('express');
var util = require('util');

var app = express();

var golbalInterceptor1 = function (req, res, next) {

    console.log(util.format('GLOBAL INTERCEPTOR1==> Requested Path is %s', req.path));
    next();
};

var golbalInterceptor2 = function (req, res, next) {

    console.log(util.format('GLOBAL INTERCEPTOR2==> Requested Path is %s', req.path));
    next();
};

app.use(golbalInterceptor1);
app.use(golbalInterceptor2);

var singleInterceptor = function (req, res, next) {
    console.log(util.format('SINGLE INTERCEPTOR==> Requested Path is %s', req.path));
    next();
}

app.get('/', function (req, res) {
    res.send('Path - Root is called...');
});

app.get('/single', singleInterceptor, function (req, res) {
    res.send('Path - Single is called...');
});



app.listen(3000);

console.log('Server is running at http://localhost:3000');