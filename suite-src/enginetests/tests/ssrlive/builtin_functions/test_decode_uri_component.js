/*---
description: ssrlive/javascript builtin_functions::test_decode_uri_component
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(decodeURIComponent('hello%20world'), "hello world");

;__ce.end(undefined);
