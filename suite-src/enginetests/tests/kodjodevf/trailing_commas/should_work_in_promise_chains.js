/*---
description: js_interpreter trailing_commas::should_work_in_promise_chains
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          function then(callback,) {
            return callback(42);
          }
          checkEval(then(function(value,) {
            return value * 2;
          },), "84");
        

;__ce.end(undefined);
