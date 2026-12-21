/*---
description: duk bug/test-bug-tailcall-in-constructor-gh1554.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
object
===*/

function replacement() {
    //console.trace();
    return null;
}

function MyConstructor() {
    return replacement();
}

function test() {
    var O = new MyConstructor();
    print(typeof O);
}

test();


;__ce.end("object\n");
