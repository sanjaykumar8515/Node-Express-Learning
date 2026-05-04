var fs= require('fs');

fs.stat('asyncfile.txt', function(err, stats){
    if(err){
        console.log("STAT ERROR:"+ err.code+ " ("+ err.message +")");
        return;
    }else{
        console.log('File has size: ' + stats.size + ' bytes');
        fs.readFile('asyncfile.txt', { encoding: 'utf-8' }, function(err, data){
            if(err){
                console.log("READ ERROR:"+ err.code+ " ("+ err.message +")");
                return;
            }else{
                console.log('File content: '+ data.toString());
            }
        });
    }
});

console.log("Going to do file operations....");