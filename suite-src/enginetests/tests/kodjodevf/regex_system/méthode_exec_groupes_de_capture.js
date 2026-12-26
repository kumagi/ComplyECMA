/*---
description: js_interpreter regex_system::méthode_exec_groupes_de_capture
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
/([a-z]+)(\d+)/.exec("hello123")
;
checkEval(/([a-z]+)(\d+)/.exec("hello123")[0], "hello123");
checkEval(/([a-z]+)(\d+)/.exec("hello123")[1], "hello");
checkEval(/([a-z]+)(\d+)/.exec("hello123")[2], "123");

;__ce.end(undefined);
