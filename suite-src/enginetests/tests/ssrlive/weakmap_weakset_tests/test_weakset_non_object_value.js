/*---
description: ssrlive/javascript weakmap_weakset_tests::test_weakset_non_object_value
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(evalText("\n        let ws = new WeakSet();\n        try {\n            ws.add('string');\n            'no_error'\n        } catch (e) {\n            'error'\n        }\n    "), "error");

;__ce.end(undefined);
