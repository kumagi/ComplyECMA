/*---
description: ssrlive/javascript map_set_tests::test_set_constructor_propagates_iterator_value_errors
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(evalText("\n        function MyError() {}\n        const iterable = {\n          [Symbol.iterator]() {\n            return {\n              next() {\n                return {\n                  get value() { throw new MyError(); },\n                  done: false\n                };\n              }\n            };\n          }\n        };\n        try {\n          new Set(iterable);\n          false\n        } catch (err) {\n          err instanceof MyError\n        }\n    "), "true");

;__ce.end(undefined);
