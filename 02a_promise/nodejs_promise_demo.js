
var maxTime=1000;

var subtract = function(large, small) {
    return new Promise((resolve, reject)=> {
        var waitTime = Math.floor(Math.random() * (maxTime+1));
        setTimeout(()=>{
            if(large < small) {
                reject({message: "Negative result error", time: waitTime});
            }
            resolve({value: large - small, time: waitTime});
        }, waitTime);
    });
}

var printResult=function(result) {
    console.log("Returned value is: " + result.value + " ("+ result.time + "ms)");
}


console.log("Calling subtract for 100 and 5");
subtract(100, 5)
.then(result=> printResult(result))
.catch(error=> console.log("Error: " + error.message +" ("+ error.time + "ms)"));

console.log("Calling subtract for 5 and 100");
subtract(5, 100)
.then(result=> printResult(result))
.catch(error=> console.log("Error: " + error.message +" ("+ error.time + "ms)"));
console.log("Calling subtract for 20 and 17");
subtract(20,17)
.then(result=> printResult(result))
.catch(error=> console.log("Error: " + error.message +" ("+ error.time + "ms)"));

console.log("Calling subtract for 17 and 20");
subtract(17,20)
.then(result=> printResult(result))
.catch(error=> console.log("Error: " + error.message +" ("+ error.time + "ms)"));