/*---
description: js_interpreter function_object::function_should_have_bind_method
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        function testFunc() {
          return "bound";
        }
;
checkEval(typeof testFunc.bind, "function");

;__ce.end(undefined);
