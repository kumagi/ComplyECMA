/*---
description: js_interpreter function_object::function_should_have_apply_method
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        function testFunc() {
          return "applied";
        }
;
checkEval(typeof testFunc.apply, "function");

;__ce.end(undefined);
