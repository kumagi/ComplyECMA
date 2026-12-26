/*---
description: js_interpreter regexp::should_capture_groups
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var regex = new RegExp("(\\w+)\\s+(\\w+)")
;
var result = regex.exec("Hello World")
;
checkEval(result[0], "Hello World");
checkEval(result[1], "Hello");
checkEval(result[2], "World");

;__ce.end(undefined);
