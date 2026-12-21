/*---
description: duk regexp/test-regexp-charclass-invalid-order.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
/[a-z]/
SyntaxError
===*/

function test() {
    try {
        print(eval('/[a-z]/'));
        print(eval('/[z-a]/'));
    } catch (e) {
        print(e.name);
    }
}

test();


;__ce.end("/[a-z]/\nSyntaxError\n");
