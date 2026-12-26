/*---
description: js_interpreter es2021_features::AggregateError_can_be_thrown_and_caught
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(evalText("        try {\n          throw new AggregateError([\"e1\", \"e2\"], \"Test\");\n        } catch (e) {\n          e.name + \": \" + e.message;\n        }\n      "), "AggregateError: Test");

;__ce.end(undefined);
