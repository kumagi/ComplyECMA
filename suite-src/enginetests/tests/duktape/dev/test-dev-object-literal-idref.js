/*---
description: duk dev/test-dev-object-literal-idref.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*
 *  ES2015 IdentifierName in object literal.
 */

/*===
{"foo":123,"Math":{},"bar":234}
{"foo":123,"Math":987,"bar":234}
===*/

function test() {
    var bar = 234;
    var obj;

    obj = {
        foo: 123,
        Math,
        bar,
        Math
    };
    print(JSON.stringify(obj));

    obj = {
        foo: 123,
        Math,
        bar,
        Math: 987
    };
    print(JSON.stringify(obj));
}

test();


;__ce.end("{\"foo\":123,\"Math\":{},\"bar\":234}\n{\"foo\":123,\"Math\":987,\"bar\":234}\n");
