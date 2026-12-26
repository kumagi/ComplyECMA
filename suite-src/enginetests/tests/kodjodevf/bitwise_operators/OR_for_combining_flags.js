/*---
description: js_interpreter bitwise_operators::OR_for_combining_flags
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const READ = 0b100;
          const WRITE = 0b010;
          const EXECUTE = 0b001;
          const permissions = READ | WRITE | EXECUTE;
          checkEval(permissions, "7");
        

;__ce.end(undefined);
