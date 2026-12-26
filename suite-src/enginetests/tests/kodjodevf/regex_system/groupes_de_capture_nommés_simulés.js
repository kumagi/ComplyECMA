/*---
description: js_interpreter regex_system::groupes_de_capture_nommés_simulés
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(/^(\w+)\s+(\w+)$/.exec("John Doe"), "John Doe,John,Doe");

;__ce.end(undefined);
