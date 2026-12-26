/*---
description: ssrlive/javascript builtin_functions::test_encode_uri_component
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(encodeURIComponent('hello world'), "hello%20world");

;__ce.end(undefined);
