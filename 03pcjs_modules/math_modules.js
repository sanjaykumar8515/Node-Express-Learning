const maxTime=1000;
const name="Math Module";

const subtract = (large, small, callback) => {
    const waitTime = Math.floor(Math.random() * (maxTime+1));
        if(large < small) {
           setTimeout(function() {
               var error = new Error("Nagetive result error");
               callback(error, null, waitTime);
           }, waitTime);
        } else {
            setTimeout(()=> {
                var result = large - small;
                callback(null, result, waitTime);
            }, waitTime);
        }
    
};
 //export {name as modulename, subtract};
module.exports = {
    modulename: name,
    subtract: subtract
};