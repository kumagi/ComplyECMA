/*---
description: js_interpreter map::Map_clear_operation
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const map = new Map();
        map.set('a', 1);
        map.set('b', 2);
        map['clear']();
;
checkEval(map.size, "0");

;__ce.end(undefined);
