/*---
description: js_interpreter regex_system::équivalence_constructeur_vs_literal
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
new RegExp("hello", "i").source
;
checkEval(new RegExp("test", "gi").flags, "gi");

;__ce.end(undefined);
