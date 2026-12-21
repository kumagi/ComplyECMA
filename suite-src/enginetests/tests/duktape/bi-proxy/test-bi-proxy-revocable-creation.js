/*---
description: duk bi-proxy/test-bi-proxy-revocable-creation.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
[object Object]
true
[object Object]
true true true
[object Function]
true true true
 false false true
0 false false true
===*/

var target = { foo: 123 };

var P = Proxy.revocable(target, {});
print(Object.prototype.toString.call(P));
print(Object.getPrototypeOf(P) === Object.prototype);

print(Object.prototype.toString.call(P.proxy));
var pd = Object.getOwnPropertyDescriptor(P, 'proxy');
print(pd.writable, pd.enumerable, pd.writable);

print(Object.prototype.toString.call(P.revoke));
var pd = Object.getOwnPropertyDescriptor(P, 'revoke');
print(pd.writable, pd.enumerable, pd.writable);

Object.getOwnPropertyNames(P).forEach(function (k) {
    if (k === 'proxy' || k === 'revoke') {
        return;
    }
    print('extra key:', k);
});
Object.getOwnPropertySymbols(P).forEach(function (s) {
    print('extra symbol:', String(s));
});

var pd = Object.getOwnPropertyDescriptor(P.revoke, 'name') || {};
print(pd.value, pd.writable, pd.enumerable, pd.configurable);

var pd = Object.getOwnPropertyDescriptor(P.revoke, 'length') || {};
print(pd.value, pd.writable, pd.enumerable, pd.configurable);


;__ce.end("[object Object]\ntrue\n[object Object]\ntrue true true\n[object Function]\ntrue true true\n false false true\n0 false false true\n");
