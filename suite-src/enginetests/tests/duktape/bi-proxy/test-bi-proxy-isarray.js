/*---
description: duk bi-proxy/test-bi-proxy-isarray.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
[1,2,3]
true
===*/

var P = new Proxy([1, 2, 3], {});
print(JSON.stringify(P));
print(Array.isArray(P));


;__ce.end("[1,2,3]\ntrue\n");
