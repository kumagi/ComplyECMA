/*---
description: js_interpreter function_object::function_should_have_prototype_property
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        function TestConstructor() {}
;
checkEval(TestConstructor.hasOwnProperty("prototype"), "true");
checkEval(TestConstructor.prototype.constructor === TestConstructor, "true");

;__ce.end(undefined);
