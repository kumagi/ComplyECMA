/*---
description: js_interpreter complete_prototype_system::primitives_instanceof_returns_false
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          var tests = [];
          tests.push(5 instanceof Number);
          tests.push("hello" instanceof String);
          tests.push(true instanceof Boolean);
          tests.push(null instanceof Object);
          tests.push(undefined instanceof Object);
          checkEval(tests.join(','), "false,false,false,false,false");
        

;__ce.end(undefined);
