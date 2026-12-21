/*---
description: duk bug/test-bug-array-fastpath-push-retval.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*
 *  https://github.com/svaarala/duktape/pull/1154
 */

/*===
number 5
===*/

function test() {
    var arr = [ 1, 2, 3 ];
    var ret = arr.push('foo', 'bar');
    print(typeof ret, ret);
}

test();


;__ce.end("number 5\n");
