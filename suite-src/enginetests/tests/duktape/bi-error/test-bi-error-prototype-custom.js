/*---
description: duk bi-error/test-bi-error-prototype-custom.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
function function false true
function function false true
function function false true
===*/

function test() {
    var pd;

    // Property attributes of a few interesting accessors.

    pd = Object.getOwnPropertyDescriptor(Error.prototype, 'fileName');
    print(typeof pd.get, typeof pd.set, pd.enumerable, pd.configurable);
    pd = Object.getOwnPropertyDescriptor(Error.prototype, 'lineNumber');
    print(typeof pd.get, typeof pd.set, pd.enumerable, pd.configurable);
    pd = Object.getOwnPropertyDescriptor(Error.prototype, 'stack');
    print(typeof pd.get, typeof pd.set, pd.enumerable, pd.configurable);
}

test();


;__ce.end("function function false true\nfunction function false true\nfunction function false true\n");
