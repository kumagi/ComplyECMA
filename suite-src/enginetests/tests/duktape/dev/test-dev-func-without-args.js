/*---
description: duk dev/test-dev-func-without-args.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*
 *  Development time testcase for a function without arguments
 */

/*===
hello world
===*/

eval("(function() { print('hello world'); })();");


;__ce.end("hello world\n");
