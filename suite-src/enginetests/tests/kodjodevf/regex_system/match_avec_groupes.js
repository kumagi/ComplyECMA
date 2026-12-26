/*---
description: js_interpreter regex_system::match_avec_groupes
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval("email@example.com".match(/(\w+)@(\w+)\.(\w+)/), "email@example.com,email,example,com");

;__ce.end(undefined);
