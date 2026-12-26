/*---
description: js_interpreter template_literals::should_handle_escaped_backticks
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(`Escaped backtick: \``, "Escaped backtick: `");

;__ce.end(undefined);
