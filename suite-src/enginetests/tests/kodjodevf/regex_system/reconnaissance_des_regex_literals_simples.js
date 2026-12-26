/*---
description: js_interpreter regex_system::reconnaissance_des_regex_literals_simples
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
/hello/
;
checkEval(/world/i, "/world/i");
checkEval(/test/gi, "/test/gi");

;__ce.end(undefined);
