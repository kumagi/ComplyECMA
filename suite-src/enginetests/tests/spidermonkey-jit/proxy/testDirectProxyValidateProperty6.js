/*---
description: jit proxy/testDirectProxyValidateProperty6.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-ecma_6-shell.js, sm-lib-asserts.js, sm-shell.js]
flags: [noStrict]
---*/
load(libdir + "asserts.js");

/*
 * Throw a TypeError if both the current descriptor and the descriptor returned
 * by the trap are accessor descriptors, the current descriptor is
 * non-configurable, and the descriptor returned by the trap has a different
 * setter.
 */
var target = {};
Object.defineProperty(target, 'foo', {
    set: function (value) {i
        target.foo = 'bar';
    },
    configurable: false
});
var caught = false;
assertThrowsInstanceOf(function () { 
    Object.getOwnPropertyDescriptor(new Proxy(target, {
        getOwnPropertyDescriptor: function (target, name) {
            return {
                set: function (value) {
                    target.foo = 'baz';
                },
                configurable: false
            };
        }
    }), 'foo');
}, TypeError);

;__ce.end(undefined);
