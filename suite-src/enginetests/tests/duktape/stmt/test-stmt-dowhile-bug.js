/*---
description: duk stmt/test-stmt-dowhile-bug.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*
 *  Test that we support the invalid but out-in-the-wild variation
 *  described in:
 *
 *    https://bugs.ecmascript.org/show_bug.cgi?id=8
 */

/*===
loop
false
===*/

print(eval("do{print('loop')}while(false)false"));


;__ce.end("loop\nfalse\n");
