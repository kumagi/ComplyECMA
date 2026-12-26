/*---
description: ssrlive/javascript functions::test_function_apply_rejects_primitive_argarray
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(evalText("\n            try {\n                (function() {}).apply(null, true);\n                false\n            } catch (e) {\n                e instanceof TypeError\n            }\n        "), "true");

;__ce.end(undefined);
