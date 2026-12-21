/*---
description: duk bi-json/test-bi-json-enc-replacer-proxy.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
{"foo":123,"bar":234}
{"foo":123,"bar":234}
===*/

print(JSON.stringify({ foo: 123, bar: 234, quux: 345 }, [ 'foo', 'bar' ]));
print(JSON.stringify({ foo: 123, bar: 234, quux: 345 }, new Proxy([ 'foo', 'bar' ], {})));


;__ce.end("{\"foo\":123,\"bar\":234}\n{\"foo\":123,\"bar\":234}\n");
