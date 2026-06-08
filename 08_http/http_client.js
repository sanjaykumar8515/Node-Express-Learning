var http = require('http');
const { hostname } = require('os');

var options={
    hostname:'info.cern.ch',
    port:80,
    path:'/',
    method:'GET'
};

console .log("Going to make http.request....");

var req= http.request(options, function(response){
    console.log("\n\n >>> http.request response>>>"+ response.statusCode+"\n");
    response.pipe(process.stdout);
});

req.end();

console.log("Going to make http.get....");

http.get("http://info.cern.ch/", function(response){
    console.log("\n\n >>> http.get response>>>"+ response.statusCode+"\n");
    response.pipe(process.stdout);
});