/*---
description: js_interpreter spread_operator::Spread_in_object_with_computed_properties
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          var base = {a: 1, b: 2};
          var key = "c";
          var obj = {...base, [key]: 3};
          checkEval(obj.c, "3");
        

;__ce.end(undefined);
