/*---
description: js_interpreter regex_system::split_avec_regex_simple
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval("a,b,c".split(/,/), "a,b,c");

;__ce.end(undefined);
