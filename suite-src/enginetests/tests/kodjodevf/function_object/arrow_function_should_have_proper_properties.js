/*---
description: js_interpreter function_object::arrow_function_should_have_proper_properties
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        var arrow = (x, y) => x + y;
;
checkEval(arrow.length, "2");
checkEval(arrow.name, "arrow");

;__ce.end(undefined);
