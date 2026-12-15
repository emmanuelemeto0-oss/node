const generatePassword = require("generate-password");

const password = generatePassword.generate({
  length: 16,
  numbers: true,
  symbols: true,
  uppercase: true,
  lowercase: true,
  strict: true,
});

console.log("Generated practice password:", password);
