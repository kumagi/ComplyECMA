/*---
description: ssrlive/javascript symbol_additional_tests::test_new_symbol_throws
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(evalText("\n            try {\n                new Symbol();\n            } catch (e) {\n                'error'\n            }\n        "), "error");

;__ce.end(undefined);
