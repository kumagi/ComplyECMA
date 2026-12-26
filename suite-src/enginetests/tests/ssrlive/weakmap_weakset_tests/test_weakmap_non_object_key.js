/*---
description: ssrlive/javascript weakmap_weakset_tests::test_weakmap_non_object_key
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(evalText("\n        let wm = new WeakMap();\n        try {\n            wm.set('string', 'value');\n            'no_error'\n        } catch (e) {\n            'error'\n        }\n    "), "error");

;__ce.end(undefined);
