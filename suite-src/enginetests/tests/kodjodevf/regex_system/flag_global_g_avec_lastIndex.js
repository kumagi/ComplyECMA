/*---
description: js_interpreter regex_system::flag_global_g_avec_lastIndex
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
/o/g.global
;
checkEval(/o/.global, "false");

;__ce.end(undefined);
