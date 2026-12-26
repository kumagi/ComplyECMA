/*---
description: js_interpreter global_functions::evaluates_variable_declarations
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          eval("var x = 42;");
          checkEval(x, "42");
        

;__ce.end(undefined);
