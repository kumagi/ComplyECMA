/*---
description: duk bi-proxy/test-bi-proxy-recursive.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
recursive proxies
success
success
===*/

/* Duktape 3.x allows Proxy as both handler and target (Duktape 2.x did not
 * allow either).
 */

function proxyHandlerTest() {
    var target = { foo: 123 };
    var handler = new Proxy({}, {});
    var proxy = new Proxy(target, handler);
    print('success');
}

function proxyTargetTest() {
    var target = new Proxy({}, {});
    var handler = {};
    var proxy = new Proxy(target, handler);
    print('success');
}

print('recursive proxies');

proxyHandlerTest();

proxyTargetTest();


;__ce.end("recursive proxies\nsuccess\nsuccess\n");
