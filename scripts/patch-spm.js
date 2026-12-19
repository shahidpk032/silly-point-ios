const fs = require("fs");
const p = "ios/App/CapApp-SPM/Package.swift";
let s = fs.readFileSync(p, "utf8");
s = s.replace(/\/\/ swift-tools-version: [0-9.]+/, "// swift-tools-version: 6.1");
s = s.replace(
  /\.package\(name: "CapacitorFirebaseAuthentication", path: "([^"]+)"\)/,
  '.package(path: "$1", traits: ["Google"])'
);
s = s.replace(
  /\.product\(name: "CapacitorFirebaseAuthentication", package: "CapacitorFirebaseAuthentication"\)/,
  '.product(name: "CapacitorFirebaseAuthentication", package: "authentication")'
);
fs.writeFileSync(p, s, "utf8");
console.log("Patched CapApp-SPM/Package.swift for Google Sign-In trait.");
