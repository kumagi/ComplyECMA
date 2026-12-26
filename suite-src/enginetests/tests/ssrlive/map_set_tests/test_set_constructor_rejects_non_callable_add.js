/*---
description: ssrlive/javascript map_set_tests::test_set_constructor_rejects_non_callable_add
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(evalText("\n        Set.prototype.add = null;\n        try {\n          new Set([1, 2]);\n          false\n        } catch (err) {\n          err instanceof TypeError\n        }\n    "), "true");

;__ce.end(undefined);
