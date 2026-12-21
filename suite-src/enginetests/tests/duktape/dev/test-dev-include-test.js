/*---
description: duk dev/test-dev-include-test.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js, duktape-util-helloworld.js]
flags: [noStrict]
---*/
/*
 *  Test the include mechanism - not an actual ECMAScript testcase.
 */

/*===
Hello world!
===*/

/*@include util-helloworld.js@*/

testHelloWorldUtility();


;__ce.end("Hello world!\n");
