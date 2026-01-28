const path = require('path');
console.log("Path Module Example:");    
console.log("Directory Name:", path.dirname(__filename));
console.log("Base Name:", path.basename(__filename));
console.log("File Extension:", path.extname(__filename));
console.log("Joined Path:", path.join('/user', 'local', 'bin', 'file.txt'));