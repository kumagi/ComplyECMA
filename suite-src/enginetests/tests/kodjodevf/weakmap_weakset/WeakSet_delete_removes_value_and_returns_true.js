/*---
description: js_interpreter weakmap_weakset::WeakSet_delete_removes_value_and_returns_true
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        var weakSet = new WeakSet();
        var value = {};
        weakSet.add(value);
        checkEval(weakSet["delete"](value), "true");
      

;__ce.end(undefined);
