/*---
description: duk dev/test-dev-eval-objlit-confusion.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
number 1
object
===*/

/* This parses as a block statement with a labeled statement
 * ("foo:") and an expression statement ("1").
 */

var t;

t = eval("{foo:1}");
print(typeof t, t);

/* Probable intended object literal. */

t = eval("({foo:1})");
print(typeof t);


;__ce.end("number 1\nobject\n");
