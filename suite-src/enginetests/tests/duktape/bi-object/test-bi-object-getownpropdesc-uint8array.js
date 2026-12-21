/*---
description: duk bi-object/test-bi-object-getownpropdesc-uint8array.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
{"value":1,"writable":true,"enumerable":true,"configurable":true}
{"value":2,"writable":true,"enumerable":true,"configurable":true}
{"value":3,"writable":true,"enumerable":true,"configurable":true}
undefined
{"value":1,"writable":true,"enumerable":true,"configurable":true}
undefined
undefined
undefined
===*/

var u8 = new Uint8Array([ 1, 2, 3 ]);
var pd;

pd = Object.getOwnPropertyDescriptor(u8, 0);
print(JSON.stringify(pd));
pd = Object.getOwnPropertyDescriptor(u8, 1);
print(JSON.stringify(pd));
pd = Object.getOwnPropertyDescriptor(u8, 2);
print(JSON.stringify(pd));

pd = Object.getOwnPropertyDescriptor(u8, 3);
print(JSON.stringify(pd));

pd = Object.getOwnPropertyDescriptor(u8, '0');
print(JSON.stringify(pd));

pd = Object.getOwnPropertyDescriptor(u8, '+0');
print(JSON.stringify(pd));

pd = Object.getOwnPropertyDescriptor(u8, '-0');
print(JSON.stringify(pd));

pd = Object.getOwnPropertyDescriptor(u8, '0.0');
print(JSON.stringify(pd));


;__ce.end("{\"value\":1,\"writable\":true,\"enumerable\":true,\"configurable\":true}\n{\"value\":2,\"writable\":true,\"enumerable\":true,\"configurable\":true}\n{\"value\":3,\"writable\":true,\"enumerable\":true,\"configurable\":true}\nundefined\n{\"value\":1,\"writable\":true,\"enumerable\":true,\"configurable\":true}\nundefined\nundefined\nundefined\n");
