/*---
description: js_interpreter template_literals::should_interpolate_object_properties
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var user = {name: "Bob", age: 30};
;
checkEval(`User: ${user.name}`, "User: Bob");

;__ce.end(undefined);
