/*---
description: duk bi-object/test-bi-object-defineproperties-argchange.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
// Object.defineProperties() normalizes the argument descriptors, but
// this must not affect the argument.

/*===
{"foo":{"value":123,"writable":true,"dummy":true},"bar":{"value":234,"writable":true,"foo":"bar"}}
{"foo":{"value":123,"writable":true,"dummy":true},"bar":{"value":234,"writable":true,"foo":"bar"}}
===*/

var descs = {
    foo: { value: 123, writable: true, dummy: true },
    bar: { value: 234, writable: true, foo: 'bar' }
};

var O = {};
print(JSON.stringify(descs));
Object.defineProperties(O, descs);
print(JSON.stringify(descs));


;__ce.end("{\"foo\":{\"value\":123,\"writable\":true,\"dummy\":true},\"bar\":{\"value\":234,\"writable\":true,\"foo\":\"bar\"}}\n{\"foo\":{\"value\":123,\"writable\":true,\"dummy\":true},\"bar\":{\"value\":234,\"writable\":true,\"foo\":\"bar\"}}\n");
