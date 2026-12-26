/*---
description: echojs nan1.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
console.log(NaN);
// crashes ejs at the moment console.log(Number.prototype.toString.call(NaN));
console.log(NaN == NaN);
console.log(NaN === NaN);

;__ce.end("NaN\nfalse\nfalse\n");
