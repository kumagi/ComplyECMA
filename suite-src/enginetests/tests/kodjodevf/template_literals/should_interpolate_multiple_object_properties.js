/*---
description: js_interpreter template_literals::should_interpolate_multiple_object_properties
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var user = {name: "Bob", age: 30};
;
checkEval(`${user.name} (${user.age})`, "Bob (30)");

;__ce.end(undefined);
