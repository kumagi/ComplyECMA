/*---
description: duk stmt/test-stmt-block.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*
 *  Block statement (E5 Section 12.1).
 */

/*===
before
inside 1
inside 2
after
===*/

print('before');
{
    print('inside 1');
    print('inside 2');
}
print('after');


;__ce.end("before\ninside 1\ninside 2\nafter\n");
