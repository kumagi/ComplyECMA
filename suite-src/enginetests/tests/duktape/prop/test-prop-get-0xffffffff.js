/*---
description: duk prop/test-prop-get-0xffffffff.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
foo
undefined
foo
bar
undefined
bar
quux
undefined
quux
===*/

var obj = { [2**32-2]: 'foo', [2**32-1]: 'bar', [2**32]: 'quux' };
print(obj[0xfffffffe]);
print(obj['0xfffffffe']);
print(obj['4294967294']);
print(obj[0xffffffff]);
print(obj['0xffffffff']);
print(obj['4294967295']);
print(obj[0x100000000]);
print(obj['0x100000000']);
print(obj['4294967296']);


;__ce.end("foo\nundefined\nfoo\nbar\nundefined\nbar\nquux\nundefined\nquux\n");
