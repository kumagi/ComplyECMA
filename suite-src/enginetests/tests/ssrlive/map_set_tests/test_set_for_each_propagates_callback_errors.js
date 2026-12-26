/*---
description: ssrlive/javascript map_set_tests::test_set_for_each_propagates_callback_errors
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(evalText("\n        const set = new Set([1]);\n        let counter = 0;\n        try {\n          set.forEach(function() {\n            counter++;\n            throw new Error(\"boom\");\n          });\n          false\n        } catch (err) {\n          counter === 1 && err instanceof Error\n        }\n    "), "true");

;__ce.end(undefined);
