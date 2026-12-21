/*---
description: duk bug/test-bug-tonumber-u0000.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
0 Infinity
NaN
===*/

/* An empty string ToNumber() coerces to +0 (this is explicitly specified).
 * A string which cannot be interpreted as a StringNumericLiteral must
 * produce a NaN.
 *
 * A string containing just a U+0000 character is easily confused with an
 * empty string in C code, so this testcase ensures that doesn't happen.
 */

print(+'', 1/(+''));
print(+'\u0000');


;__ce.end("0 Infinity\nNaN\n");
