/*---
description: duk regexp/test-regexp-test-call.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*
 *  Test() should have the same behavior as exec(), except that the return
 *  value is just a boolean.
 */

var r, t;

/*===
true
false
===*/

r = /foo/;
t = r.test('foo');
print(t);
t = r.test('bar');
print(t);

/*===
true
false
===*/

r = /(foo)/i;
t = r.test('Foo');
print(t);
t = r.test('bar');
print(t);

/*===
0
true 3
true 6
true 9
false 0
===*/

r = /foo/gi;
print(r.lastIndex);
t = r.test('fooFooFOO');
print(t, r.lastIndex);
t = r.test('fooFooFOO');
print(t, r.lastIndex);
t = r.test('fooFooFOO');
print(t, r.lastIndex);
t = r.test('fooFooFOO');
print(t, r.lastIndex);


;__ce.end("true\nfalse\ntrue\nfalse\n0\ntrue 3\ntrue 6\ntrue 9\nfalse 0\n");
