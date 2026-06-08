var express= require('express'),
path= require('path');

var bodyParser= require('body-parser');
var empoyeeRouter= require('./routes/employee.js');

var app = express();

app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'pug');

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({extended: false}));

app.use('/employee', empoyeeRouter);

app.listen(3000);
console.log("Express server running at http://localhost:3000/");