/*---
description: js_interpreter regex_system::création_basique
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
new RegExp("hello")
;
checkEval(new RegExp("world", "i"), "/world/i");
checkEval(new RegExp("test", "gi"), "/test/gi");

;__ce.end(undefined);
