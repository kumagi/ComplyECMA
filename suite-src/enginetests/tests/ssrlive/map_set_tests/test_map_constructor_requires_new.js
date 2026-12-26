/*---
description: ssrlive/javascript map_set_tests::test_map_constructor_requires_new
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(evalText("\n        try {\n          Map();\n          false\n        } catch (err) {\n          err instanceof TypeError\n        }\n    "), "true");

;__ce.end(undefined);
