/*---
description: js_interpreter function_object::function_should_have_call_method
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        function testFunc() {
          return "called";
        }
;
checkEval(typeof testFunc.call, "function");

;__ce.end(undefined);
