/*---
description: echojs number2.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
console.log(Number(5) + Number(10));
console.log(new Number(5) + new Number(10));
console.log(new Number(5).valueOf() + new Number(10));

;__ce.end("15\n15\n15\n");
