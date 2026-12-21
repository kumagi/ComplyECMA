/*---
description: duk bi-proxy/test-bi-proxy-revoked-instanceof.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
false
undefined
TypeError
===*/

var target = function test() {};
var P = Proxy.revocable(target, {});
try {
    print({} instanceof P.proxy);
} catch (e) {
    print(e.name);
    //print(e.stack);
}
print(P.revoke());
try {
    print({} instanceof P.proxy);
} catch (e) {
    print(e.name);
    //print(e.stack);
}


;__ce.end("false\nundefined\nTypeError\n");
