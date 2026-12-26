/*---
description: js_interpreter es2023_features::should_throw_RangeError_for_out_of_bounds_negative_index
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(evalText("        const arr = [1, 2, 3];\n        try {\n          arr.with(-10, 99);\n          'no error';\n        } catch (e) {\n          e.name;\n        }\n      "), "RangeError");

;__ce.end(undefined);
