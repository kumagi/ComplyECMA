/*---
description: ssrlive/javascript builtin_functions::test_json_parse_invalid_input_throws_syntax_error
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(evalText("\n            try {\n              JSON.parse(\"\\u000b1234\");\n              false\n            } catch (err) {\n              err instanceof SyntaxError\n            }\n        "), "true");

;__ce.end(undefined);
