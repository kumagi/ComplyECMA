/*---
description: echojs object-is1.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
console.log(Object.is());
console.log(Object.is(undefined, undefined));
console.log(Object.is(undefined, null));
console.log(Object.is(null, null));
console.log(Object.is(NaN, NaN));
console.log(Object.is(5, 5));
console.log(Object.is("hi", "h" + "i"));
console.log(Object.is("hi", new String("hi")));

;__ce.end("true\ntrue\nfalse\ntrue\ntrue\ntrue\ntrue\nfalse\n");
