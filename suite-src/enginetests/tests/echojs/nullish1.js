/*---
description: echojs nullish1.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
console.log(null ?? "a");
console.log(undefined ?? "b");
console.log(0 ?? "no");
console.log("" ?? "no");
console.log(false ?? "no");
console.log(NaN ?? "no");
let count = 0;
function rhs() { count++; return 42; }
console.log(7 ?? rhs(), count);
console.log(null ?? rhs(), count);
console.log((null ?? undefined) ?? "chain");

;__ce.end("a\nb\n0\n\nfalse\nNaN\n7 0\n42 1\nchain\n");
