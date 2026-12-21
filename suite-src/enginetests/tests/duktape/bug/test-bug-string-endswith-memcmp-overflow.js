/*---
description: duk bug/test-bug-string-endswith-memcmp-overflow.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
===*/

var v3 = "c".repeat(536870912);
var v4 = "base64".endsWith(v3);


;__ce.end("");
