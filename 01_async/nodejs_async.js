//Arrow function new ways to handle async code in Node.js
//setTimeout(() => console.log("Hello World"), 3000);



//ESS older way
setTimeout(function() {
    console.log("Hello from old function");
}, 3000);

console.log("Timer started....");