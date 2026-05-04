var fs= require('fs');

fs.createReadStream('large_file.txt', { encoding: 'utf-8' })
  .pipe(process.stdout);

fs.createReadStream('large_file.txt', { encoding: 'utf-8' })
  .pipe(fs.createWriteStream('copy_large_file.txt', { encoding: 'utf-8' }));