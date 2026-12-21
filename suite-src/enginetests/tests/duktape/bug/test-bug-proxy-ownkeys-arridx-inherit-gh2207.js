/*---
description: duk bug/test-bug-proxy-ownkeys-arridx-inherit-gh2207.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
// https://github.com/svaarala/duktape/issues/2207

/*===
{"foo":0,"nonEnumerable":0}
===*/

Object.defineProperty(Array.prototype, 0, { set: function () { } });

function jsonStringifyOwnKeysProxyTest () {
  target = { foo: 0, nonEnumerable: 0 };
  proxy = new Proxy(target, { $: function () { }, ownKeys: function () { return [ 'foo', 'nonEnumerable' ] } });
  print(String(JSON.stringify(proxy)));
}

jsonStringifyOwnKeysProxyTest();


;__ce.end("{\"foo\":0,\"nonEnumerable\":0}\n");
