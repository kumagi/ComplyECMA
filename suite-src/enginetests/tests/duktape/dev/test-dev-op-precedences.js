/*---
description: duk dev/test-dev-op-precedences.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*
 *  Various operator precedence and associativity tests.
 */

/*===
true
false
===*/

/* equality operators are left associative */

/*     1 == 2 === false
   <=> (1 == 2) === false
   <=> false === false
   <=> true
*/

print( 1 == 2 === false );

/*     1 == (2 === false)
   <=> 1 == false
   <=> false
*/

print( 1 == (2 === false) );


;__ce.end("true\nfalse\n");
