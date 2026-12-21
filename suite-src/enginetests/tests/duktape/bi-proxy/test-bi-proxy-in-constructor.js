/*---
description: duk bi-proxy/test-bi-proxy-in-constructor.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*
 *  If an ECMAScript constructor returns an object value, the value replaces
 *  the default instance created (the 'this' value that a constructor gets).
 *  This can be used to wrap the 'this' value behind a Proxy.
 */

/*===
BAR
===*/

function MyConstructor(x) {
    this.foo = x;
    return new Proxy(this, {
        get: function (targ, key, recv) {
            var val = targ[key];
            return (typeof val === 'string' ? val.toUpperCase() : val);
        }
    });
}

function test() {
    var o = new MyConstructor('bar');
    print(o.foo);
}

test();


;__ce.end("BAR\n");
