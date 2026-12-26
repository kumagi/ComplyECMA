/*---
description: js_interpreter trailing_commas::should_work_with_default_parameters_and_trailing_comma
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          function greet(name, greeting = "Hello",) {
            return greeting + " " + name;
          }
          checkEval(greet("World"), "Hello World");
        

;__ce.end(undefined);
