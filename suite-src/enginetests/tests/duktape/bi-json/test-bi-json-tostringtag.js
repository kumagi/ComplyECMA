/*---
description: duk bi-json/test-bi-json-tostringtag.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
JSON
false false true
===*/

var pd;

print(JSON[Symbol.toStringTag]);
pd = Object.getOwnPropertyDescriptor(JSON, Symbol.toStringTag);
print(pd.writable, pd.enumerable, pd.configurable);


;__ce.end("JSON\nfalse false true\n");
