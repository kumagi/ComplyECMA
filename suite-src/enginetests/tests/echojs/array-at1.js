/*---
description: echojs array-at1.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
var a = [1, 2, 3];
console.log(a.at(0));
console.log(a.at(2));
console.log(a.at(-1));
console.log(a.at(-3));

// out of range is undefined
console.log(a.at(3));
console.log(a.at(-4));
console.log(a.at(Infinity));
console.log(a.at(-Infinity));

// index goes through ToIntegerOrInfinity
console.log(a.at(1.5));
console.log(a.at(-0.5));
console.log(a.at(NaN));
console.log(a.at("2"));
console.log(a.at());

console.log([].at(0));

// generic over array-likes
console.log([].at.call({ length: 2, 0: "x", 1: "y" }, -1));

console.log([].at.length);

;__ce.end("1\n3\n3\n1\nundefined\nundefined\nundefined\nundefined\n2\n1\n1\n3\n1\nundefined\ny\n1\n");
