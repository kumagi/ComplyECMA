/*---
description: echojs array4.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
var array = [];
array.push(5);
console.log(array.length);

array.push(1, 2, 3, 4);
console.log(array.length);

var b = array.pop();
console.log(array.length);
console.log(b);

;__ce.end("1\n5\n4\n4\n");
