const process = require('process');
require("dotenv").config();

console.log("Current working directory:", process.cwd());
console.log("Process ID:", process.pid);
console.log("Node.js version:", process.version);
console.log("Platform:", process.platform);

console.log("Environment Variables: PORT: ", process.env.PORT);