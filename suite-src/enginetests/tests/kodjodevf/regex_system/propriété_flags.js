/*---
description: js_interpreter regex_system::propriété_flags
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
/hello/i.flags
;
checkEval(/test/gim.flags, "gim");
checkEval(new RegExp("hello", "gi").flags, "gi");

;__ce.end(undefined);
