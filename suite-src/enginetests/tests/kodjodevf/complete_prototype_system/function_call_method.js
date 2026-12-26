/*---
description: js_interpreter complete_prototype_system::function_call_method
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          function greet(name) {
            return "Hello, " + name + "!";
          }
          checkEval(greet.call(null, "World"), "Hello, World!");
        

;__ce.end(undefined);
