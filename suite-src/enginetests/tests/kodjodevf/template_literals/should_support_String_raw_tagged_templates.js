/*---
description: js_interpreter template_literals::should_support_String_raw_tagged_templates
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(String.raw`abc${123}d`, "abc123d");

;__ce.end(undefined);
