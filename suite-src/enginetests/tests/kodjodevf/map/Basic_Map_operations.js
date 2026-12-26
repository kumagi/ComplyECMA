/*---
description: js_interpreter map::Basic_Map_operations
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const map = new Map();
        map.set('a', 1);
        map.set('b', 2);
        map.set('c', 3);
;
checkEval(map.get("a"), "1");
checkEval(map.get("b"), "2");
checkEval(map.has("c"), "true");
checkEval(map.has("d"), "false");
checkEval(map.size, "3");

;__ce.end(undefined);
