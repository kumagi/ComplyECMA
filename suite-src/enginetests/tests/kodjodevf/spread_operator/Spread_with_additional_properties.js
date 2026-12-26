/*---
description: js_interpreter spread_operator::Spread_with_additional_properties
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          var base = {a: 1, b: 2};
          var extended = {...base, c: 3, d: 4};
          checkEval(extended.a + extended.c, "4");
        

;__ce.end(undefined);
