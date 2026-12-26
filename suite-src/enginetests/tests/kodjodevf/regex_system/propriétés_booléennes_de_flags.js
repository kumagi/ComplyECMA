/*---
description: js_interpreter regex_system::propriétés_booléennes_de_flags
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
/hello/i.ignoreCase
;
checkEval(/hello/g.global, "true");
checkEval(/hello/m.multiline, "true");
checkEval(/hello/.global, "false");
checkEval(/hello/.ignoreCase, "false");

;__ce.end(undefined);
