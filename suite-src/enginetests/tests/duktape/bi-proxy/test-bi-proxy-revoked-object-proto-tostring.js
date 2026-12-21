/*---
description: duk bi-proxy/test-bi-proxy-revoked-object-proto-tostring.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
[object Function]
[object Math]
[object Math]
TypeError
===*/

print(Object.prototype.toString.call(new Proxy(Math.cos,{})));
print(Object.prototype.toString.call(new Proxy(Math,{})));

var P = Proxy.revocable(Math, {});

print(Object.prototype.toString.call(P.proxy));
P.revoke();
try {
    print(Object.prototype.toString.call(P.proxy));
} catch (e) {
    print(e.name);
}


;__ce.end("[object Function]\n[object Math]\n[object Math]\nTypeError\n");
