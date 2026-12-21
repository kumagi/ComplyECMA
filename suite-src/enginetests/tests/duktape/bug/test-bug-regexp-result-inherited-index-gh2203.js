/*---
description: duk bug/test-bug-regexp-result-inherited-index-gh2203.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
// https://github.com/svaarala/duktape/issues/2203

/*===
fundefinedo
===*/

Object.defineProperty(Array.prototype, 0, { set: function () { } });
print(String('foo'.replace(/(o)|(o)/)));


;__ce.end("fundefinedo\n");
