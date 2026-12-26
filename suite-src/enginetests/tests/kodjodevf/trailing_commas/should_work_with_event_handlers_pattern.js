/*---
description: js_interpreter trailing_commas::should_work_with_event_handlers_pattern
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          function addEventListener(event, callback,) {
            return callback(event);
          }
          checkEval(addEventListener("click", function(e,) {
            return e + " handled";
          },), "click handled");
        

;__ce.end(undefined);
