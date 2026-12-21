/*---
description: jit proxy/testDirectProxyValidateProperty2.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-ecma_6-shell.js, sm-lib-asserts.js, sm-shell.js]
flags: [noStrict]
---*/
load(libdir + "asserts.js");

/*
 * Throw a TypeError if the enumerable fields of the current descriptor and the
 * descriptor returned by the trap are the boolean negation of each other
 */
var target = {};
Object.defineProperty(target, 'foo', {
    configurable: false,
    enumerable: true
});
var caught = false;
assertThrowsInstanceOf(function () { 
    Object.getOwnPropertyDescriptor(new Proxy(target, {
        getOwnPropertyDescriptor: function (target, name) {
            return {
                configurable: false,
                enumerable: false
            };
        }
    }), 'foo');
}, TypeError);

var target = {};
Object.defineProperty(target, 'foo', {
    configurable: false,
    enumerable: false
});
var caught = false;
assertThrowsInstanceOf(function () { 
    Object.getOwnPropertyDescriptor(new Proxy(target, {
        getOwnPropertyDescriptor: function (target, name) {
            return {
                configurable: false,
                enumerable: true
            };
        }
    }), 'foo');
}, TypeError);

;__ce.end(undefined);
