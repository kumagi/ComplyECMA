/*---
description: echojs array23.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
// generator: esm

var a = Array.of(7);
console.log(a.toString());

a = Array.of("hola");
console.log(a.toString());

a = Array.of("hola", "world");
console.log(a.toString());

a = Array.of(13, 27, "foo");
console.log(a.toString());

a = Array.of(undefined);
console.log(a.toString());

a = Array.of(null);
console.log(a.toString());

a = Array.of();
console.log(a.toString());

;__ce.end("7\nhola\nhola,world\n13,27,foo\n\n\n\n");
