var maxTime=1000;
var name="Math Module";

var subtract = function(large, small, callback) {
    var waitTime = Math.floor(Math.random() * (maxTime+1));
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
module.exports = {
    modulename: name,
    subtract: subtract
};