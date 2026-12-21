/*---
description: duk bug/test-bug-lt-nul.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
false
false
true
false
true
false
===*/

/* Testcase for a bug in comparing strings with embedded NULs.
 * strncmp(), which stops comparing at NULs, was used.
 */

print('foo\u0000f' < 'foo\u0000e');
print('foo\u0000f' < 'foo\u0000f');
print('foo\u0000f' < 'foo\u0000g');

print('' < '');
print('' < '\u0000');
print('\u0000' < '');


;__ce.end("false\nfalse\ntrue\nfalse\ntrue\nfalse\n");
