/*---
description: duk bi-proxy/test-bi-proxy-revoked-isarray.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
true
undefined
TypeError
===*/

var target = [];
var P = Proxy.revocable(target, {});
try {
    print(Array.isArray(P.proxy));
} catch (e) {
    print(e.name);
    //print(e.stack);
}
print(P.revoke());
try {
    print(Array.isArray(P.proxy));
} catch (e) {
    print(e.name);
    //print(e.stack);
}


;__ce.end("true\nundefined\nTypeError\n");
