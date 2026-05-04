var process= require('process');

console.log('Process ID:', process.pid);
console.log('Current Working Directory=', process.cwd());
console.log('Node.js Version:', process.version);


console.log('Platform:', process.platform);
console.log('Architecture:', process.arch);
console.log('Memory Usage:', process.memoryUsage());
console.log('Uptime:', process.uptime());
console.log('Environment Variables:', process.env);
console.log('Command Line Arguments:', process.argv);

process.on('exit', (code) => {
    console.log(`Process is exiting with code ${code}`);
  });

  process.on('SIGINT', () => {
    console.log('Received SIGINT. Exiting...');
    process.exit(0);
  });

  process.on('uncaughtException', (err) => {
    console.error('Uncaught Exception:', err);
    process.exit(1);
  });
  
  process.on('unhandledRejection', (reason, promise) => {
    console.error('Unhandled Rejection at:', promise, 'reason:', reason);
    process.exit(1);
  });
  
  console.log('Process is running...');