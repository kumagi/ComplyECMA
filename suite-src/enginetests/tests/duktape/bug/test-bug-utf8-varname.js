/*---
description: duk bug/test-bug-utf8-varname.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*
 *  https://github.com/svaarala/duktape/issues/103
 */

/*===
count: 2
===*/

function test() {
    var my_变量=1;
    my_变量++;
    print('count:', my_变量);
}

test();


;__ce.end("count: 2\n");
