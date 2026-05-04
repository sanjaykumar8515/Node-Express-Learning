var fs=require('fs');

console.log('File has sized to: ' + fs.statSync('syncfile.txt').size + ' bytes');

console.log('File content: '+ fs.readFileSync('syncfile.txt', { encoding: 'utf-8' }));s