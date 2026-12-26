/*---
description: js_interpreter weakmap_weakset::WeakMap_get_returns_undefined_for_non_existent_key
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        var weakMap = new WeakMap();
        var key = {};
        checkEval(weakMap.get(key), "undefined");
      

;__ce.end(undefined);
