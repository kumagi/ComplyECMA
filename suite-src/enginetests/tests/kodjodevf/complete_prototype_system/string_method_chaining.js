/*---
description: js_interpreter complete_prototype_system::string_method_chaining
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          checkEval("  Hello World  ".trim().toUpperCase().substring(0, 5), "HELLO");
        

;__ce.end(undefined);
