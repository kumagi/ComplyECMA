/*---
description: js_interpreter function_object::function_properties_should_be_properly_typed
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        function complexFunc(a, b, c, d, e) {
          return a + b + c + d + e;
        }
;
checkEval(typeof complexFunc.length, "number");
checkEval(typeof complexFunc.name, "string");
checkEval(typeof complexFunc.prototype, "object");

;__ce.end(undefined);
