/*---
description: duk bi-proxy/test-bi-proxy-object-tostring.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*
 *  Object.prototype.toString() for a Proxy object should reflect the target,
 *  not the Proxy itself.
 */

/*===
[object Array]
===*/

function test() {
    var proxy = new Proxy([], {});

    // This should print [object Array] (verified against Firefox).
    print(Object.prototype.toString.call(proxy));
}

test();


;__ce.end("[object Array]\n");
