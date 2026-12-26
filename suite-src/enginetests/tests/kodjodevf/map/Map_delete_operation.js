/*---
description: js_interpreter map::Map_delete_operation
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const map = new Map();
        map.set('x', 10);
        map.set('y', 20);
        const deleted = map['delete']('x');
;
checkEval(deleted, "true");
checkEval(map.has("x"), "false");
checkEval(map.size, "1");

;__ce.end(undefined);
