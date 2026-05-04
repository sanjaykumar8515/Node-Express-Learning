var fs= require('fs');

var readStream= fs.createReadStream('large_file.txt',{ encoding:'utf-8'});


var count=0;
readStream.on('readable', function(){
    var buffer;
    while(null !== (buffer= readStream.read())){
        count ++;
        console.log(">>>>>>>>>>>>>>>>" + count + ")   Data>>>>>>>>>>>>: " + buffer);
    }
});

readStream.on('end', function(){    
    console.log("Stream ended, read " + count + " chunks");
});