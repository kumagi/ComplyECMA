/*---
description: echojs decl1.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
// an initializer in the middle of other declarations
var foo,
    arr = [],
    bar;

foo = 5;
arr.push(foo);
bar = {};
arr.push(bar);

console.log(arr.length);

;__ce.end("2\n");
