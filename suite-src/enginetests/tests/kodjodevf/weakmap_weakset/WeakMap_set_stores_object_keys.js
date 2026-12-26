/*---
description: js_interpreter weakmap_weakset::WeakMap_set_stores_object_keys
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        var weakMap = new WeakMap();
        var key = {};
        weakMap.set(key, "value");
        checkEval(weakMap.get(key), "value");
      

;__ce.end(undefined);
