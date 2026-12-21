/*---
description: jit proxy/testDirectProxyValidateProperty3.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-ecma_6-shell.js, sm-lib-asserts.js, sm-shell.js]
flags: [noStrict]
---*/
load(libdir + "asserts.js");

/*
 * Throw a TypeError if the current descriptor is a data descriptor and the
 * descriptor returned by the trap is not, or vice versa, and the current
 * descriptor is non-configurable
 */
var target = {};
Object.defineProperty(target, 'foo', {
    value: 'bar',
    configurable: false
});
var caught = false;
assertThrowsInstanceOf(function () { 
    Object.getOwnPropertyDescriptor(new Proxy(target, {
        getOwnPropertyDescriptor: function (target, name) {
            return {
                get: function () {
                    return 'bar';
                },
                configurable: false
            };
        }
    }), 'foo');
}, TypeError);

var target = {};
Object.defineProperty(target, 'foo', {
    value: function () {
        return 'bar';
    },
    configurable: false
});
assertThrowsInstanceOf(function () { 
    Object.getOwnPropertyDescriptor(new Proxy(target, {
        getOwnPropertyDescriptor: function (target, name) {
            return {
                value: 'bar',
                configurable: false
            };
        }
    }), 'foo');
}, TypeError);

;__ce.end(undefined);
