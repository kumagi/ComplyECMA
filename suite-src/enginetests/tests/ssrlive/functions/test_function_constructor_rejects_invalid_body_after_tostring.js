/*---
description: ssrlive/javascript functions::test_function_constructor_rejects_invalid_body_after_tostring
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(evalText("\n            try {\n                new Function({});\n                false\n            } catch (e) {\n                e instanceof SyntaxError\n            }\n        "), "true");

;__ce.end(undefined);
