var maxTime=1000; // 1 second
//subtract API - Implementation of callback

var subtract = function(large, small, callback) {
    var waitTime = Math.floor(Math.random() * (maxTime+1)); // random time between 0 and maxTime milliseconds 
        if(large < small) {
           setTimeout(function() {
               var error = new Error("Nagetive result error");
               callback(error, null, waitTime);
           }, waitTime);
        } else {
            setTimeout(function() {
                var result = large - small;
                callback(null, result, waitTime);
            }, waitTime);
        }
    
};
//user of the subtract API

var handleCallback= function(error, result, time){
    if(erroe){
        console.log("Error: " + error.message + " (" + time + "ms)");
    } else {
        console.log("Returned value is: " + result + " (" + time + "ms)");
    }

};


console.log("Calling subtract for 100 and 5");
subtract(100, 5, handleCallback);

console.log("Calling subtract for 5 and 100");
subtract(5, 100, handleCallback);
console.log("Calling subtract for 20 and 17");
subtract(20,17, handleCallback);

console.log("Calling subtract for 17 and 20");
subtract(17,20, handleCallback);