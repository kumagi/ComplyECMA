/*---
description: js_interpreter es2020_dynamic_import::should_return_a_Promise_when_module_loader_is_not_set
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(import("./test.js"), "[object Promise]");

;__ce.end(undefined);
