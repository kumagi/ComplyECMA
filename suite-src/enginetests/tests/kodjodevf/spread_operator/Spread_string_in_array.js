/*---
description: js_interpreter spread_operator::Spread_string_in_array
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          var chars = [..."hello"];
          checkEval(chars, "h,e,l,l,o");
        

;__ce.end(undefined);
