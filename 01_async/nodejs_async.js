

console.log("Timer started....");

//Arrow function new ways to handle aync code in Node.js
setTimeout(()=>{
    console.log("Hellow form new arrow function");
},3300);

//Ess older ways
setTimeout( function(){
    console.log("Hello from old function");
},3000);

console.log("Timer ended");