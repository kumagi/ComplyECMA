/*---
description: echojs map3.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
// generator: esm

var arr = [
    ["usa", "hamburger"],
    ["mx", "taco"],
    ["it", "pizza"],
];
var map = new Map(arr);

console.log(map.get("usa"));
console.log(map.get("mx"));
console.log(map.get("it"));
console.log(map.get("de"));

;__ce.end("hamburger\ntaco\npizza\nundefined\n");
