var express = require('express'),
path = require('path');

var app = express();

app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'pug');
app.use(require('stylus').middleware(path.join(__dirname, 'public')));
app.use(express.static(path.join(__dirname, 'public')));

app.get('/index', function(req, res) {
  res.render('index');
});

app.get('/myindex', function(req, res) {
  res.render('myindex',{layout:'my_layout'});
});

app.get('/cssindex', function(req, res) {
  res.render('cssindex',{layout:'css_layout'});
});

app.get('/stylusindex', function(req, res) {
  res.render('stylusindex',{layout:'stylus_layout'});
});

app.listen(3000);

console.log("Express server running at http://localhost:3000/");