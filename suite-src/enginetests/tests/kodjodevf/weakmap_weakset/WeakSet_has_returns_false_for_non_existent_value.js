/*---
description: js_interpreter weakmap_weakset::WeakSet_has_returns_false_for_non_existent_value
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        var weakSet = new WeakSet();
        var value = {};
        checkEval(weakSet.has(value), "false");
      

;__ce.end(undefined);
