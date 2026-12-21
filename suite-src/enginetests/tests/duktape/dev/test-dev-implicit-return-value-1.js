/*---
description: duk dev/test-dev-implicit-return-value-1.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/* XXX: for eval/global code */
/* XXX: test for handling of 'valued' and 'non-valued' statements */

/*===
3
3
===*/

/* basic case */
print(eval('1+2;'));

/* an empty statement (like debugger) must not alter non-empty previous result */
print(eval('1+2; debugger;'));


;__ce.end("3\n3\n");
