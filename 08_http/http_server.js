var http = require('http');

var server= http.createServer(function(request,response){
    console.log("Incomming request: "+ request.method+" "+ request.url);
    response.writeHead(200, {"Content-Type":"text/html"});
    response.end("hello  Nodejs  HTTp Server"+"\n");
});

server.listen(8000);
console.log("HTTP Server runnung at port 8000. Access http://localhost:8000/ to see the response");