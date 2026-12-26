/*---
description: js_interpreter regex_system::méthode_exec_pas_de_match
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(/xyz/.exec("hello world"), "null");

;__ce.end(undefined);
