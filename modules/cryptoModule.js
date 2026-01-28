const crypto = require("crypto");

const password = "myPassword123";

const hash = crypto
  .createHash("sha256")
  .update(password)
  .digest("hex");

console.log(hash);

const salt = crypto.randomBytes(16).toString("hex");

const hash1 = crypto
  .createHash("sha256")
  .update(password + salt)
  .digest("hex");

console.log(salt);
console.log(hash1);


crypto.scrypt("password123", "salt", 64, (err, derivedKey) => {
  console.log("scrypt: ",derivedKey.toString("hex"));
});

const token = crypto.randomBytes(32).toString("hex");
console.log("token: ",token);
