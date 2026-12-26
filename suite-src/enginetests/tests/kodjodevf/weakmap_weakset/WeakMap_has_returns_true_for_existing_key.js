/*---
description: js_interpreter weakmap_weakset::WeakMap_has_returns_true_for_existing_key
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        var weakMap = new WeakMap();
        var key = {};
        weakMap.set(key, "value");
        checkEval(weakMap.has(key), "true");
      

;__ce.end(undefined);
