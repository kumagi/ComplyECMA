/*---
description: js_interpreter regex_system::échappement_de_caractères
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
/a\/b/
;
checkEval(/\d{3}-\d{2}-\d{4}/, "/\\d{3}-\\d{2}-\\d{4}/");

;__ce.end(undefined);
