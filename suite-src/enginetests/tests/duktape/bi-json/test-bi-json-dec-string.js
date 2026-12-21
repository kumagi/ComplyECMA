/*---
description: duk bi-json/test-bi-json-dec-string.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*
 *  Test JSON string parsing with various input lengths;
 *  exercises bufwriter handling, intended for asserts and
 *  valgrinding.
 */

/*===
===*/

function test() {
    var str = '';
    var tmp;
    var i, j;

    for (i = 0; i < 1024; i++) {
        str += 'x';
        tmp = JSON.stringify(str);

        for (j = 0; j < 256; j++) {
            void JSON.parse(tmp);
        }
    }
}

test();


;__ce.end("");
