/*---
description: duk expr/test-expr-postincdec.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*
 *  Postfix increment and decrement operators (E5 Sections 11.3.1, 11.3.2).
 */

/*===
123 234
123
124
125
124
ReferenceError
ReferenceError
123 234
===*/

var x = 123;
var y = 234;

print(x, y);

print(x++);
print((x)++);
print(x--);
print((x)--);

try {
    eval('print((x, y)++)');
} catch (e) {
    print(e.name);
}
try {
    eval('print((x, y)--)');
} catch (e) {
    print(e.name);
}

print(x, y);


;__ce.end("123 234\n123\n124\n125\n124\nReferenceError\nReferenceError\n123 234\n");
