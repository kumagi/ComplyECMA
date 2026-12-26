/*---
description: js_interpreter date_object::Date_instance_methods
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var d = new Date(2023, 0, 15, 10, 30, 45);
;
checkEval(d.getFullYear(), "2023");
checkEval(d.getMonth(), "0");
checkEval(d.getDate(), "15");
checkEval(d.getHours(), "10");

;__ce.end(undefined);
