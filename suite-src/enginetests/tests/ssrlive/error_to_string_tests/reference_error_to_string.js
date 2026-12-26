/*---
description: ssrlive/javascript error_to_string_tests::reference_error_to_string
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(evalText("\n            try { nonExistent(); } catch(e) { String(e) }\n        "), "ReferenceError: nonExistent is not defined");

;__ce.end(undefined);
