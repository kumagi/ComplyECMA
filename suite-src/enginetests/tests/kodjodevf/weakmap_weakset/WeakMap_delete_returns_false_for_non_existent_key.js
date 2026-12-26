/*---
description: js_interpreter weakmap_weakset::WeakMap_delete_returns_false_for_non_existent_key
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        var weakMap = new WeakMap();
        var key = {};
        checkEval(weakMap["delete"](key), "false");
      

;__ce.end(undefined);
