/*---
description: duk bi-json/test-bi-json-enc-string.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*
 *  Stringify strings of various lengths; exercises bufwriter
 *  handling.
 */

/*===
===*/

function test() {
    var str = '';
    var i, j;

    for (i = 0; i < 1024; i++) {
        str += 'x';

        for (j = 0; j < 256; j++) {
            void JSON.stringify(str);
        }
    }
}

test();


;__ce.end("");
