/*---
description: js_interpreter function_object::function_should_have_name_property
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        function namedFunction() {
          return 42;
        }
;
checkEval(namedFunction.name, "namedFunction");

;__ce.end(undefined);
