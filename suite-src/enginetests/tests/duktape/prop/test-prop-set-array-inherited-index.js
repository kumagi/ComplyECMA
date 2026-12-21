/*---
description: duk prop/test-prop-set-array-inherited-index.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
1 foo
1 foo
aiee
===*/

Object.defineProperty(Array.prototype, '1000', { value: 'aiee', writable: false });
var arr = [];
arr[0] = 'foo';
print(arr.length, String(arr));
arr[1000] = 'bar';  // Inherited '1000' key is not writable.
print(arr.length, String(arr));
print(arr[1000]);


;__ce.end("1 foo\n1 foo\naiee\n");
