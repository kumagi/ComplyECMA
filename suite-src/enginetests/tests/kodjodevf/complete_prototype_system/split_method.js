/*---
description: js_interpreter complete_prototype_system::split_method
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          checkEval("a,b,c".split(",").join("|"), "a|b|c");
        

;__ce.end(undefined);
