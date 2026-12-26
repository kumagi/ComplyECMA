/*---
description: ssrlive/javascript functions::test_function_constructor_preserves_tostring_throw_value
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(evalText("\n            try {\n                new Function({ toString() { throw 7; } });\n                false\n            } catch (e) {\n                e === 7\n            }\n        "), "true");

;__ce.end(undefined);
