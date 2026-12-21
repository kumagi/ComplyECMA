/*---
description: duk dev/test-dev-lnot.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/* XXX: missing a lot of coercion tests */

/*===
true
false
true
false
true
false
===*/

print(true)
print(!true);
print(!!true);
print(false);
print(!false);
print(!!false);

/*===
false
true
true
false
false
true
===*/

print(!{});   // ToBoolean({}) -> true
print(!!{});
print(!'');   // ToBoolean('') -> false
print(!!'');
print(!'a');  // ToBoolean('a') -> true
print(!!'a');


;__ce.end("true\nfalse\ntrue\nfalse\ntrue\nfalse\nfalse\ntrue\ntrue\nfalse\nfalse\ntrue\n");
