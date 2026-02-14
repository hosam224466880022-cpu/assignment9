const crypto = require("crypto");

// Generate Keys
const { publicKey, privateKey } = crypto.generateKeyPairSync("rsa", {
  modulusLength: 2048,
});

exports.encrypt = (text) => {
  return crypto.publicEncrypt(publicKey, Buffer.from(text)).toString("base64");
};

exports.decrypt = (encryptedText) => {
  return crypto.privateDecrypt(
    privateKey,
    Buffer.from(encryptedText, "base64")
  ).toString("utf8");
};
