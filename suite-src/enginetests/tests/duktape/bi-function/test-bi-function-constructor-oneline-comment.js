/*---
description: duk bi-function/test-bi-function-constructor-oneline-comment.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*
 *  Function constructor argument may end with a single line comment.
 *  See https://github.com/svaarala/duktape/issues/1754.
 */

/*===
foo
===*/

print(new Function('return "foo" //lastline')());


;__ce.end("foo\n");
