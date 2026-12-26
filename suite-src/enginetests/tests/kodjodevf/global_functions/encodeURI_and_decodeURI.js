/*---
description: js_interpreter global_functions::encodeURI_and_decodeURI
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(encodeURI("hello world"), "hello%20world");

;__ce.end(undefined);
