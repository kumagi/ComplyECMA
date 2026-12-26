/*---
description: js_interpreter typed_arrays_array_methods::error_handling_reduce_empty_array_without_initial_value
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(evalText("        const arr = new Int8Array([]);\n        try {\n          arr.reduce(function(a, b) { return a + b; });\n          false;\n        } catch (e) {\n          true;\n        }\n      "), "true");

;__ce.end(undefined);
