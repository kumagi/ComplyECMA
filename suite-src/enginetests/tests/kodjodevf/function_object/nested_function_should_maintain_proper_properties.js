/*---
description: js_interpreter function_object::nested_function_should_maintain_proper_properties
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        function outer() {
          function inner(x) {
            return x * 2;
          }
          return inner;
        }
        var innerFunc = outer();
;
checkEval(innerFunc.length, "1");
checkEval(innerFunc.name, "inner");

;__ce.end(undefined);
