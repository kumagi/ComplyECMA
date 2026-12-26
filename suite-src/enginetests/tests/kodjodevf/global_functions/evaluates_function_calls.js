/*---
description: js_interpreter global_functions::evaluates_function_calls
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          function add(a, b) { return a + b; }
          checkEval(eval("add(10, 20)"), "30");
        

;__ce.end(undefined);
