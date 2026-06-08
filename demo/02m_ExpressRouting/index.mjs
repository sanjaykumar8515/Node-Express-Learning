import express from 'express';

import customerRouter from './routes/customer.mjs';
import employeeRouter from './routes/employee.mjs';

const app = express();

app.use('/customer', customerRouter);
app.use('/employee', employeeRouter);

app.listen(3000);

console.log("Express server running at http://localhost:3000/");