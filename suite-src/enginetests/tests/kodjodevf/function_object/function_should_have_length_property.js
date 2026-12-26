/*---
description: js_interpreter function_object::function_should_have_length_property
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        function testFunc(a, b, c) {
          return a + b + c;
        }
;
checkEval(testFunc.length, "3");

;__ce.end(undefined);
