/*---
description: otto global::Test_encodeURIComponent
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
encodeURIComponent("http://example.com/ Nothing happens.")
;
checkEval(encodeURIComponent("http://example.com/ _^#")
, "http%3A%2F%2Fexample.com%2F%20_%5E%23");

;__ce.end(undefined);
