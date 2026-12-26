/*---
description: js_interpreter object_basic::object_with_computed_keys
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        var key = "dynamic";
        var obj = {
          [key]: "value",
          [key + "2"]: "another value"
        };
        checkEval(obj.dynamic, "value");
      

;__ce.end(undefined);
