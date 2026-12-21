/*---
description: duk dev/test-dev-mutate-propaccess-in-rhs.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*
 *  Mutate an LHS property access in the RHS.
 */

/*===
{"foo":234,"bar":345}
{"foo":234}
{"foo":234,"bar":345}
{"foo":234}
===*/

function test1() {
    var alt1 = { foo: 234 };
    var alt2 = { foo: 234 };
    var obj;

    obj = alt1;
    obj.bar = (obj = alt2, 345);
    print(JSON.stringify(alt1));
    print(JSON.stringify(alt2));
}

function test2() {
    var alt1 = { foo: 234 };
    var alt2 = { foo: 234 };
    var obj;

    obj = alt1;
    obj['bar'] = (obj = alt2, 345);
    print(JSON.stringify(alt1));
    print(JSON.stringify(alt2));
}

test1();
test2();


;__ce.end("{\"foo\":234,\"bar\":345}\n{\"foo\":234}\n{\"foo\":234,\"bar\":345}\n{\"foo\":234}\n");
