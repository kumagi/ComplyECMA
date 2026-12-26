/*---
description: js_interpreter function_object::anonymous_function_should_have_name_anonymous
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        var anonFunc = function() {
          return 42;
        };
;
checkEval(anonFunc.name, "anonFunc");

;__ce.end(undefined);
