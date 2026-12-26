/*---
description: js_interpreter default_parameters::should_support_default_parameters_in_function_declarations
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        function greet(name = "World", prefix = "Hello") {
          return prefix + ", " + name + "!";
        }
;
checkEval(greet(), "Hello, World!");
checkEval(greet("Alice"), "Hello, Alice!");
checkEval(greet("Bob", "Hi"), "Hi, Bob!");

;__ce.end(undefined);
