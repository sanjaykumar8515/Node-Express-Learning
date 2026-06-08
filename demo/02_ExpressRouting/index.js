var express= require('express');

var customerRouter= require('./routes/customer');
var employeeRouter= require('./routes/employee');

var app = express();

app.use('/customer', customerRouter);
app.use('/employee', employeeRouter);

app.listen(3000);

console.log("Express server running at http://localhost:3000/");