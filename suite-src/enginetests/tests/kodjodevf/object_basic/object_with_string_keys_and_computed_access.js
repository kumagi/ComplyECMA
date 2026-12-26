/*---
description: js_interpreter object_basic::object_with_string_keys_and_computed_access
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        var obj = {
          "first name": "John",
          "last-name": "Doe",
          "123": "numeric key"
        };
        checkEval(obj["first name"], "John");
      

;__ce.end(undefined);
