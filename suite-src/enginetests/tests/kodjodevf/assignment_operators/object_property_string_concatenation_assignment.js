/*---
description: js_interpreter assignment_operators::object_property_string_concatenation_assignment
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          var obj = {message: "Hello"};
          obj.message += " World";
          checkEval(obj.message, "Hello World");
        

;__ce.end(undefined);
