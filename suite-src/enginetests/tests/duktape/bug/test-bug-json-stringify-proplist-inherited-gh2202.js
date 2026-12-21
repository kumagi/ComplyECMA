/*---
description: duk bug/test-bug-json-stringify-proplist-inherited-gh2202.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
// https://github.com/svaarala/duktape/issues/2202

/*===
A
B
{}
===*/

print('A');
Object.defineProperty(Array.prototype, 0, { set: function () { } })
print('B');
print(String(JSON.stringify({ }, [ 0, 0])));


;__ce.end("A\nB\n{}\n");
