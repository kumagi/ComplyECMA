/*---
description: duk dev/test-dev-equality.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*
 *  Basic equality operator tests
 */

/* XXX: fine grained coercion checks */

/*===
false true false
true false true
false true false
true false true
===*/

print(1 == 2, 2 == 2, 3 == 2);
print(1 != 2, 2 != 2, 3 != 2);
print(1 === 2, 2 === 2, 3 === 2);
print(1 !== 2, 2 !== 2, 3 !== 2);

/*===
true
false
false
true
===*/

print(123 == '123');
print(123 === '123');

print(123 != '123');
print(123 !== '123');


;__ce.end("false true false\ntrue false true\nfalse true false\ntrue false true\ntrue\nfalse\nfalse\ntrue\n");
