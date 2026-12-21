/*---
description: duk dev/test-dev-regexp-leading-zero-quant.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
false
true
===*/

/* Leading zeroes are allowed and the quantifier is still parsed as
 * decimal.
 */

r = /x{010,011}/;
print(r.test('xxxxxxxx'));

r = /x{010,011}/;
print(r.test('xxxxxxxxxx'));


;__ce.end("false\ntrue\n");
