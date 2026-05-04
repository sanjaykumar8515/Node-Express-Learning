var os= require('os');

var convertTOMB=function(value){
    return(Math.round((value/1024/1024)*100)/100);
}

console.log('Host: ' + os.hostname());
console.log('OS type: ' + os.type());
console.log('OS platform: ' + os.platform());
console.log('OS release: ' + os.release());
console.log('OS uptime: ' + (os.uptime()/60).toFixed(0) + ' minutes');
console.log('OS loadavg: ' + os.loadavg());
console.log('OS total mem: ' + convertTOMB(os.totalmem()) + ' MB');
console.log('OS free mem: ' + convertTOMB(os.freemem()) + ' MB');
console.log('Number of CPUs: ' + os.cpus().length);
console.log('CPU model: ' + os.cpus()[0].model);
console.log('CPU speed: ' + os.cpus()[0].speed);


if(os.cpus().length>1){
    for(var i=0; i<os.cpus().length; i++){
        console.log('CPU #' + (i+1) + ' model: ' + os.cpus()[i].model);
        console.log('CPU #' + (i+1) + ' speed: ' + os.cpus()[i].speed);
    }
}
var fs= require('fs');
var path= require('path');

var filePath= path.join(__dirname, 'osinfo.txt');

var getOSinfo= function(){
    var type= os.type();
    if(type==='Darwin'){
        type='OSX';
    }else if(type==='Windows_NT'){
        type='Windows';
    }
    var release= os.release();
    var cpu= os.cpus()[0].model;
    var uptime= os.uptime();
    var userInfo= os.userInfo();
    console.log('System:', type);
    console.log('Release:', release);
    console.log('CPU model:', cpu);
    console.log('Uptime: ~', (uptime/60).toFixed(0), 'min');
    console.log('User name:', userInfo.username);
    console.log('Home dir:', userInfo.homedir);
};

fs.appendFile(filePath, 'System: ' + os.type() + '\n', function(err){
    if(err) throw err;
    console.log('The file has been saved!');
});

fs.appendFile(filePath, 'Release: ' + os.release() + '\n', function(err){
    if(err) throw err;
    console.log('The file has been saved!');
});

fs.appendFile(filePath, 'CPU model: ' + os.cpus()[0].model + '\n', function(err){
    if(err) throw err;
    console.log('The file has been saved!');
});

fs.appendFile(filePath, 'Uptime: ~' + (os.uptime()/60).toFixed(0) + 'min' + '\n', function(err){
    if(err) throw err;
    console.log('The file has been saved!');
});

fs.appendFile(filePath, 'User name: ' + os.userInfo().username + '\n', function(err){
    if(err) throw err;
    console.log('The file has been saved!');
});

fs.appendFile(filePath, 'Home dir: ' + os.userInfo().homedir + '\n', function(err){
    if(err) throw err;
    console.log('The file has been saved!');
}); 

getOSinfo();