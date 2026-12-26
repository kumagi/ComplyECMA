/*---
description: ssrlive/javascript symbol_static_tests::test_symbol_key_for_no_args_error
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(evalText("\n            try {\n                Symbol.keyFor();\n            } catch (e) {\n                \"error\"\n            }\n        "), "error");

;__ce.end(undefined);
