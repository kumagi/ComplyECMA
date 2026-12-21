/*---
description: duk dev/test-dev-comma.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
var t;

/*===
1 2 3
3
===*/

print(1,2,3)
print((1,2,3))

/*===
foo
bar
undefined
foo
bar
3
===*/

/* This parses as: (t = print('foo')), (print('bar')), (1+2);
 * So 't' gets return value of print('foo') = undefined.
 */
t = print('foo'), print('bar'), 1 + 2;
print(t);

t = (print('foo'), print('bar'), 1 + 2);
print(t);

/*===
3
===*/

t = eval("1, 2, 3");
print(t);


;__ce.end("1 2 3\n3\nfoo\nbar\nundefined\nfoo\nbar\n3\n3\n");
