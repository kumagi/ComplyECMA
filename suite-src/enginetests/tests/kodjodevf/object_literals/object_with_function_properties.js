/*---
description: js_interpreter object_literals::object_with_function_properties
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        var obj = {
          greet: function(name) {
            return "Hello, " + name + "!";
          },
          value: 42
        };
        checkEval(obj.greet("World"), "Hello, World!");
      

;__ce.end(undefined);
