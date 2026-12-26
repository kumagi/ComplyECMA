/*---
description: js_interpreter es2024_features::should_throw_error_if_callback_is_not_a_function
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(evalText("        try {\n          Object.groupBy([1, 2, 3], 'not a function');\n          false;\n        } catch (e) {\n          true;\n        }\n      "), "true");

;__ce.end(undefined);
