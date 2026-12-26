/*---
description: js_interpreter date_object::Invalid_Date
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(new Date("invalid"), "Invalid Date");

;__ce.end(undefined);
