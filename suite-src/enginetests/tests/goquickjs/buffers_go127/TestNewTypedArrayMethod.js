/*---
description: go-quickjs TestNewTypedArrayMethod
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((a) => { a[0] = 4; return a.constructor.name + " " + a.length }, "(a) => { a[0] = 4; return a.constructor.name + \" \" + a.length }");

;__ce.end(undefined);
