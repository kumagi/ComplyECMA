/*---
description: js_interpreter template_literals::should_handle_escaped_dollar_signs
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var x = 10;
;
checkEval(`Price: \$${x}`, "Price: $10");

;__ce.end(undefined);
