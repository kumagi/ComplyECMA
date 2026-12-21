/*---
description: duk bi-error/test-bi-error-prototype.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
string true false true
string true false true
function true false true
===*/

function test() {
    var pd;

    pd = Object.getOwnPropertyDescriptor(Error.prototype, 'name');
    print(typeof pd.value, pd.writable, pd.enumerable, pd.configurable);
    pd = Object.getOwnPropertyDescriptor(Error.prototype, 'message');
    print(typeof pd.value, pd.writable, pd.enumerable, pd.configurable);
    pd = Object.getOwnPropertyDescriptor(Error.prototype, 'toString');
    print(typeof pd.value, pd.writable, pd.enumerable, pd.configurable);
}

test();


;__ce.end("string true false true\nstring true false true\nfunction true false true\n");
