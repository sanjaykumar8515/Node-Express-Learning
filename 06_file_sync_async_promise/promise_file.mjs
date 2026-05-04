import { stat, readFile } from "node:fs/promises";


//ES2015 Promise Approach
// function doFileOperations(){
//     stat('promisefile.txt')
//     .then((stats)=>{
//         console.log('File has size: ' + stats.size + ' bytes');
//         return readFile('promisefile.txt', { encoding: 'utf-8' });
//     })
//     .then((data)=>{
//         console.log('File content: '+ data.toString());
//     })
//     .catch((err)=>{
//         console.log(`ERROR:  ${err.code} (${err.message})`);
//     });
// }

//ES2017 Async/Await Approach
async function doFileOperations() {
    try{
        const stats= await stat('promisefile.txt');
        console.log('File has size: ' + stats.size + ' bytes');
        const data= await readFile('promisefile.txt', { encoding: 'utf-8' });
        console.log('File content: '+ data.toString());

    }catch(err){
        console.log(`ERROR:  ${err.code} (${err.message})`);
    }

}
doFileOperations();
console.log("Going to do file operations....");


// function stat(filePath) {
//     return new Promise((resolve, reject) => {
//         fs.stat(filePath, (err, stats) => {
//             if (err) {
//                 reject(err);
//             } else {
//                 resolve(stats);
//             }
//         });
//     });
// };