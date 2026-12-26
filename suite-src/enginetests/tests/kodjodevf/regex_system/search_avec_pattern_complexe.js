/*---
description: js_interpreter regex_system::search_avec_pattern_complexe
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval("Price: $123.45".search(/\d+\.\d+/), "8");

;__ce.end(undefined);
