/*---
description: js_interpreter map::Map_with_object_keys
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const map = new Map();
        const key1 = {};
        const key2 = {name: 'test'};
        map.set(key1, 'object1');
        map.set(key2, 'object2');
;
checkEval(map.get(key1), "object1");
checkEval(map.get(key2), "object2");
checkEval(map.size, "2");

;__ce.end(undefined);
