/*---
description: ssrlive/javascript functions::test_function_with_console_log
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function greet(name) { console.log('Hello', name); return 'done'; } checkEval(greet('World'), "done");

;__ce.end(undefined);
