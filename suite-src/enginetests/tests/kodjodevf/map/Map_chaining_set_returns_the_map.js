/*---
description: js_interpreter map::Map_chaining_set_returns_the_map
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const map = new Map();
        const result = map.set('a', 1);
;
checkEval(result === map, "true");
checkEval(map.get("a"), "1");

;__ce.end(undefined);
