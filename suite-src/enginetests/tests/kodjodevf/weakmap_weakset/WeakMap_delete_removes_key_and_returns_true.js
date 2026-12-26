/*---
description: js_interpreter weakmap_weakset::WeakMap_delete_removes_key_and_returns_true
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        var weakMap = new WeakMap();
        var key = {};
        weakMap.set(key, "value");
        checkEval(weakMap["delete"](key), "true");
      

;__ce.end(undefined);
