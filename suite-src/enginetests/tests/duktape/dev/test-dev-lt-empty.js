/*---
description: duk dev/test-dev-lt-empty.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/* Empty strings must be treated as equal.  Because there is a special
 * code path for these, test as a special case.
 */

/*===
false
true
false
true
true
false
true
false
true
true
false
false
false
true
false
true
===*/

print('' < '');
print('' <= '');
print('' > '');
print('' >= '');
print('' == '');
print('' != '');
print('' === '');
print('' !== '');

print('' < 'foo');
print('' <= 'foo');
print('' > 'foo');
print('' >= 'foo');
print('' == 'foo');
print('' != 'foo');
print('' === 'foo');
print('' !== 'foo');


;__ce.end("false\ntrue\nfalse\ntrue\ntrue\nfalse\ntrue\nfalse\ntrue\ntrue\nfalse\nfalse\nfalse\ntrue\nfalse\ntrue\n");
