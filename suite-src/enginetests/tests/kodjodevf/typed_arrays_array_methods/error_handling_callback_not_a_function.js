/*---
description: js_interpreter typed_arrays_array_methods::error_handling_callback_not_a_function
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(evalText("        const arr = new Uint8Array([1, 2, 3]);\n        try {\n          arr.forEach(42);\n          false;\n        } catch (e) {\n          true;\n        }\n      "), "true");

;__ce.end(undefined);
