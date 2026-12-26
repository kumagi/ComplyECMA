/*---
description: js_interpreter weakmap_weakset::WeakSet_add_stores_object_values
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        var weakSet = new WeakSet();
        var value = {};
        weakSet.add(value);
        checkEval(weakSet.has(value), "true");
      

;__ce.end(undefined);
