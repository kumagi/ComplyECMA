/*---
description: js_interpreter regex_system::search_basique
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
"Hello World".search(/o/)
;
checkEval("Hello World".search(/World/), "6");
checkEval("Hello World".search(/xyz/), "-1");

;__ce.end(undefined);
