var express= require('express'),
path= require('path'),
home= require('./routes/home.js');

var app = express();

app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'pug');

app.use('/', home);

app.listen(3000);
console.log("Express server running at http://localhost:3000/");