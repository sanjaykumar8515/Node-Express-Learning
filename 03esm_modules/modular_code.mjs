//var mathModule= require('./math_modules.mjs');
import * as mathModule from './math_modules.mjs';
const handleCallback=function(error, result,time) {
    if(error) {
        console.log("Error: " + error.message +" ("+ time + "ms)");
    } else {
        console.log("Returned value is: " + result + " ("+ time + "ms)");
    }
};

console.log("Calling subtract for 100 and 5");
mathModule.subtract(100, 5, handleCallback);

console.log("Calling subtract for 5 and 100");
mathModule.subtract(5, 100, handleCallback);
console.log("Calling subtract for 20 and 17");
mathModule.subtract(20,17, handleCallback);

console.log("Calling subtract for 17 and 20");
mathModule.subtract(17,20, handleCallback);

console.log("================================");
console.log("The 'name' variable is (which has been exported) : " + mathModule.modulename);
console .log("The 'maxtime' variable is not exported: " + mathModule.maxTime);