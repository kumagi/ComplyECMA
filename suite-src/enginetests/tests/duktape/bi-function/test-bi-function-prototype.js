/*---
description: duk bi-function/test-bi-function-prototype.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*
 *  Function prototype
 */

/*===
[object Function]
true
true
true 0
true true
undefined undefined
string "" false false true
===*/

function functionPrototypeTest() {
    var ret;
    var pd;

    print(Object.prototype.toString.call(Function.prototype));
    print(Object.getPrototypeOf(Function.prototype) === Object.prototype);
    print(Object.isExtensible(Function.prototype));
    print('length' in Function.prototype, Function.prototype.length);
    print('constructor' in Function.prototype, Function.prototype.constructor === Function);

    ret = Function.prototype('foo', 'bar');
    print(typeof ret, ret);

    // ES2015 added '.name'.  Function.prototype provides an empty default name.
    // It is not writable, but it is configurable so that Object.defineProperty()
    // can be used to set the name of an anonymous function.
    pd = Object.getOwnPropertyDescriptor(Function.prototype, 'name');
    print(typeof pd.value, JSON.stringify(pd.value), pd.writable, pd.enumerable, pd.configurable);
}

functionPrototypeTest();


;__ce.end("[object Function]\ntrue\ntrue\ntrue 0\ntrue true\nundefined undefined\nstring \"\" false false true\n");
