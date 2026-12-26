/*---
description: ssrlive/javascript object_literals::test_console_log_with_object
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let obj = {test: 'value'}; console.log(obj.test); checkEval(obj.test, "value");

;__ce.end(undefined);
