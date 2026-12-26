/*---
description: js_interpreter spread_in_calls::spread_empty_array
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        function test() {
          return arguments.length;
        }
        const arr = [];
        checkEval(test(...arr), "0");
      

;__ce.end(undefined);
