/*---
description: ssrlive/javascript map_set_tests::test_set_constructor_closes_iterator_when_add_throws
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(evalText("\n        let closed = 0;\n        const iterable = {\n          [Symbol.iterator]() {\n            return {\n              next() { return { value: 1, done: false }; },\n              return() { closed++; }\n            };\n          }\n        };\n        Set.prototype.add = function() { throw new Error(\"boom\"); };\n        try {\n          new Set(iterable);\n          false\n        } catch (err) {\n          closed === 1 && err instanceof Error\n        }\n    "), "true");

;__ce.end(undefined);
