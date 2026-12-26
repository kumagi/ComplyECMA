/*---
description: ssrlive/javascript reflect_tests::test_object_define_properties_invalid_getter_throws
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(evalText("\n            var o = {};\n            try {\n                Object.defineProperties(o, { a: { get: 5 } });\n                'NO THROW';\n            } catch (e) { 'THROW ' + (e.name || e); }\n        "), "THROW TypeError");

;__ce.end(undefined);
