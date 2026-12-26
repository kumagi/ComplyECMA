/*---
description: js_interpreter regex_system::méthode_exec_match_simple
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
/\d+/.exec("abc123def")
;
let m = /\d+/.exec("abc123def"); checkEval(m.index, "3");

;__ce.end(undefined);
